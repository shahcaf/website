import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    
    // Get user from session
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    // Check message limit
    const today = new Date().toISOString().split('T')[0];
    const { data: usage, error: usageError } = await supabase
      .from('user_usage')
      .select('message_count')
      .eq('user_id', session.user.id)
      .eq('date', today)
      .single();

    const messageCount = usage?.message_count || 0;
    const maxMessagesPerDay = 50;

    if (messageCount >= maxMessagesPerDay) {
      return NextResponse.json(
        { error: 'Daily message limit reached' },
        { status: 429 }
      );
    }

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful AI assistant.',
        },
        {
          role: 'user',
          content: message,
        },
      ],
      temperature: 0.7,
    });

    const reply = completion.choices[0]?.message?.content || 'Sorry, I could not generate a response.';

    // Save message to database
    const { error: messageError } = await supabase
      .from('messages')
      .insert([
        {
          user_id: session.user.id,
          role: 'user',
          content: message,
        },
        {
          user_id: session.user.id,
          role: 'assistant',
          content: reply,
        },
      ]);

    // Update usage
    if (messageCount === 0) {
      await supabase
        .from('user_usage')
        .insert([
          {
            user_id: session.user.id,
            date: today,
            message_count: 1,
          },
        ]);
    } else {
      await supabase
        .from('user_usage')
        .update({ message_count: messageCount + 1 })
        .eq('user_id', session.user.id)
        .eq('date', today);
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Error processing chat:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
