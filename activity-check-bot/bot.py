"""
Discord bot for daily activity checks
"""

import os
import time
import schedule
from dotenv import load_dotenv
import discord

# Load environment variables
load_dotenv()

# Bot configuration
TOKEN = os.getenv('DISCORD_TOKEN')
CHANNEL_ID = int(os.getenv('CHANNEL_ID'))

intents = discord.Intents.default()
intents.message_content = True
intents.reactions = True

bot = discord.Client(intents=intents)

async def send_activity_check():
    """
    Send daily activity check message with reaction options
    """
    try:
        channel = bot.get_channel(CHANNEL_ID)
        if not channel:
            print("Error: Channel not found")
            return

        message_content = "📢 Activity Check - React to Confirm!\n\n" \
            "Hello @everyone!\n" \
            "We're doing an activity check to keep things organized and active.\n\n" \
            "Please react with one of the following emojis within 48 hours:\n" \
            "✅ - I'm active and staying!\n" \
            "🕐 - I'm semi-active or busy IRL\n" \
            "❌ - I'm inactive or planning to leave\n\n" \
            "Failure to respond may result in removal from roles or the server.\n" \
            "Thank you for your cooperation and commitment!\n\n" \
            "— Management Team"
        
        message = await channel.send(message_content)
        # Add reactions
        await message.add_reaction('✅')
        await message.add_reaction('🕐')
        await message.add_reaction('❌')
    except Exception as e:
        print(f"Error sending activity check: {str(e)}")

@bot.event
async def on_ready():
    """
    Event handler for when the bot is ready
    """
    print(f'Bot has connected as {bot.user}')
    try:
        # Set bot status to online and activity
        await bot.change_presence(
            status=discord.Status.online,
            activity=discord.Activity(
                type=discord.ActivityType.watching,
                name="for activity checks"
            )
        )
        
        # Schedule daily activity check at 10:00 AM
        schedule.every().day.at("10:00").do(send_activity_check)
        
        while True:
            schedule.run_pending()
            time.sleep(60)  # Check every minute
    except Exception as e:
        print(f"Error in on_ready: {str(e)}")

if __name__ == '__main__':
    try:
        bot.run(TOKEN)
    except Exception as e:
        print(f"Error running bot: {str(e)}")
