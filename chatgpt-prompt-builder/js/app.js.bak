(function() {
    'use strict';

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', () => {
        // DOM Elements
        const promptInput = document.getElementById('prompt-input');
        const toneSelect = document.getElementById('tone');
        const styleSelect = document.getElementById('style');
        const lengthSelect = document.getElementById('length');
        const formatSelect = document.getElementById('format');
        const enhanceBtn = document.getElementById('enhance-btn');
        const copyBtn = document.getElementById('copy-btn');
        const downloadBtn = document.getElementById('download-btn');
        const saveBtn = document.getElementById('save-prompt');
        const clearBtn = document.getElementById('clear-prompt');
        const exportBtn = document.getElementById('export-btn');
        const preview = document.getElementById('preview');
        const templateBtns = document.querySelectorAll('.template-btn');
        const charCount = document.getElementById('char-count');
        const wordCount = document.getElementById('word-count');
        const stars = document.querySelectorAll('.stars i');
        
        // State
        let currentRating = 0;
        let promptHistory = JSON.parse(localStorage.getItem('promptHistory')) || [];
        
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme') || 'light';
        if (savedTheme === 'dark') {
            document.body.classList.add('dark');
            const themeIcon = document.querySelector('.theme-toggle i');
            if (themeIcon) {
                themeIcon.classList.replace('fa-moon', 'fa-sun');
            }
    }

        // Templates
        const templates = {
            blog: {
                name: 'Blog Post',
                category: 'writing',
                prompt: 'Write a comprehensive blog post about [topic]. The post should be well-researched, engaging, and provide value to the reader. Include subheadings, bullet points, and a conclusion.',
                tone: 'friendly',
                style: 'detailed',
                length: 'medium'
        },
        email: {
            name: 'Professional Email',
            category: 'business',
            prompt: 'Compose a professional email regarding [subject]. The email should be clear, concise, and include a proper greeting and closing.',
            tone: 'professional',
            style: 'concise',
            length: 'short'
        },
        code: {
            name: 'Code Help',
            category: 'code',
            prompt: 'Help me with the following coding problem: [describe your issue]. Please provide a clear explanation and example code in [programming language].',
            tone: 'professional',
        }

        // Templates
        const templates = {
            blog: {
                name: 'Blog Post',
                category: 'writing',
                prompt: 'Write a comprehensive blog post about [topic]. The post should be well-researched, engaging, and provide value to the reader. Include subheadings, bullet points, and a conclusion.',
                tone: 'friendly',
                style: 'detailed',
                length: 'medium'
            },
            email: {
                name: 'Professional Email',
                category: 'business',
                prompt: 'Compose a professional email regarding [subject]. The email should be clear, concise, and include a proper greeting and closing.',
                tone: 'professional',
                style: 'concise',
                length: 'short'
            },
            code: {
                name: 'Code Help',
                category: 'code',
                prompt: 'Help me with the following coding problem: [describe your issue]. Please provide a clear explanation and example code in [programming language].',
                tone: 'professional',
                style: 'technical',
                length: 'medium'
            },
            summary: {
                name: 'Text Summary',
                category: 'writing',
                prompt: 'Summarize the following text in a clear and concise manner, highlighting the key points: [paste text here]',
                tone: 'professional',
                style: 'concise',
                length: 'short'
            },
            social: {
                name: 'Social Media Post',
                category: 'marketing',
                prompt: 'Create an engaging social media post about [topic] for [platform]. Include relevant hashtags and a call to action.',
                tone: 'casual',
                style: 'creative',
                length: 'short'
            },
            resume: {
                name: 'Resume Bullet Points',
                category: 'business',
                prompt: 'Write 3-5 strong, accomplishment-oriented bullet points for a resume describing my experience with [skill/role]. Use action verbs and quantify results when possible.',
                tone: 'professional',
                style: 'concise',
                length: 'short'
            },
            story: {
                name: 'Short Story',
                category: 'creative',
                prompt: 'Write a short story about [topic/theme]. Include well-developed characters, setting, and a clear narrative arc.',
                tone: 'creative',
                style: 'storytelling',
                length: 'long'
            },
            seo: {
                name: 'SEO Meta Description',
                category: 'marketing',
                prompt: 'Write an SEO-optimized meta description (150-160 characters) for a webpage about [topic]. Include primary keywords: [keywords].',
                tone: 'professional',
                style: 'concise',
                length: 'short'
            },
            interview: {
                name: 'Interview Questions',
                category: 'business',
                prompt: 'Generate a list of [number] interview questions for a [job title] position. Include technical, behavioral, and situational questions.',
                tone: 'professional',
                style: 'analytical',
                length: 'medium'
            },
            tutorial: {
                name: 'Step-by-Step Tutorial',
                category: 'education',
                prompt: 'Create a step-by-step tutorial on how to [task]. Assume the reader is a beginner and include clear instructions, examples, and tips.',
                tone: 'friendly',
                style: 'stepbystep',
                length: 'long'
        };
        
        const lengthModifiers = {
        short: 'Keep the response brief (1-2 paragraphs).',
        medium: 'Provide a balanced response (3-5 paragraphs).',
        long: 'Be comprehensive and detailed (6+ paragraphs).'
    };
    
    const formatModifiers = {
        paragraph: 'Format the response in well-structured paragraphs.',
        bullets: 'Format the response as bullet points.',
        steps: 'Format the response as numbered steps.',
        table: 'Format the response in a table when appropriate.',
        code: 'Format any code examples with proper syntax highlighting.'
    };
    
    // AI-powered prompt enhancement with advanced suggestions
    function enhancePrompt(prompt, tone, style, length, format) {
        // Analyze the original prompt for improvements
        const wordCount = prompt.trim().split(/\s+/).length;
        const hasQuestionMark = prompt.includes('?');
        const hasVariables = prompt.match(/\{[^}]+\}/g) || [];
        const hasInstructions = /(steps:|instructions:|please|should|must|need to)/i.test(prompt);
        
        // Generate enhancement suggestions
        const suggestions = [];
        
        // Check for clarity
        if (wordCount < 10) {
            suggestions.push('Consider adding more context or details to your prompt');
        }
        
        // Check for specific instructions
        if (!hasInstructions) {
            suggestions.push('Add specific instructions about the desired output format or structure');
        }
        
        // Check for questions
        if (!hasQuestionMark && !hasInstructions) {
            suggestions.push('Consider phrasing your request as a question for better results');
        }
        
        // Check for variables
        if (hasVariables.length === 0) {
            suggestions.push('Use {curly_braces} for dynamic variables that should be replaced');
        }
        
        // Build the enhanced prompt
        let enhanced = `# ${tone.charAt(0).toUpperCase() + tone.slice(1)} ${style} Prompt\n\n`;
        
        // Add context section with original prompt
        enhanced += `## Original Prompt\n> ${prompt.replace(/\n/g, '\n> ')}\n\n`;
        
        // Add analysis section
        enhanced += `## Analysis\n`;
        enhanced += `- **Word Count**: ${wordCount} words\n`;
        enhanced += `- **Clarity**: ${hasQuestionMark ? 'Includes specific question' : 'No direct question detected'}\n`;
        enhanced += `- **Variables**: ${hasVariables.length ? hasVariables.join(', ') : 'No variables detected'}\n\n`;

        // Add enhancement suggestions if any
        if (suggestions.length > 0) {
            enhanced += `## Suggested Improvements\n`;
            suggestions.forEach((suggestion, index) => {
                enhanced += `${index + 1}. ${suggestion}\n`;
            });
            enhanced += '\n';
        }
        
        // Add enhanced prompt section
        enhanced += `## Enhanced Prompt\n`;
        
        // Start with the original prompt
        let improvedPrompt = prompt;
        
        // Add tone instruction if not obvious
        if (!improvedPrompt.toLowerCase().includes(tone) && tone !== 'neutral') {
            improvedPrompt += `\n\nPlease respond in a ${tone} tone.`;
        }
        
        // Add format instruction if not obvious
        if (!improvedPrompt.toLowerCase().includes('format') && format !== 'paragraph') {
            improvedPrompt += `\n\nFormat the response as ${format}.`;
        }
        
        // Add length instruction if not obvious
        if (!improvedPrompt.toLowerCase().includes('length') && length !== 'medium') {
            improvedPrompt += `\n\nThe response should be ${length} in length.`;
        }
        
        // Add the improved prompt
        enhanced += improvedPrompt;
        
        // Add prompt writing tips
        enhanced += `\n\n## Prompt Writing Tips\n`;
        enhanced += `1. **Be specific**: Clearly define what you want in the response\n`;
        enhanced += `2. **Provide context**: Give background information when needed\n`;
        enhanced += `3. **Use examples**: Show examples of the desired output format\n`;
        enhanced += `4. **Set constraints**: Define any limitations or requirements\n`;
        enhanced += `5. **Iterate**: Refine your prompt based on the responses you get\n`;
        
        return enhanced;
    }

    // Initialize the application
    function init() {
        // Load last used prompt if available
        const lastPrompt = localStorage.getItem('lastPrompt');
        if (lastPrompt) {
            promptInput.value = lastPrompt;
        }
        
        // Set up event listeners
        updateCharCount();
        updateWordCount();
        // Auto-update preview with debounce
        clearTimeout(window.debounceTimer);
        window.debounceTimer = setTimeout(updatePreview, 500);
    });
    
    // Set up keyboard shortcuts
    function setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl+Enter or Cmd+Enter to enhance
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                updatePreview();
                showToast('Prompt enhanced!', 'success');
            }
            // Ctrl+S or Cmd+S to save
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                savePrompt();
            }
            // Escape to clear
            if (e.key === 'Escape') {
                clearPrompt();
            }
        });
    }
    
    // Set up all event listeners
    function setupEventListeners() {
        // Input and select changes
        promptInput.addEventListener('input', () => {
            updateCharCount();
            updateWordCount();
            // Auto-update preview with debounce
            clearTimeout(window.debounceTimer);
            window.debounceTimer = setTimeout(updatePreview, 500);
        });
        
        // Button clicks
        if (enhanceBtn) enhanceBtn.addEventListener('click', updatePreview);
        if (copyBtn) copyBtn.addEventListener('click', copyToClipboard);
        if (downloadBtn) downloadBtn.addEventListener('click', downloadPrompt);
        if (saveBtn) saveBtn.addEventListener('click', savePrompt);
        if (clearBtn) clearBtn.addEventListener('click', clearPrompt);
        if (exportBtn) exportBtn.addEventListener('click', exportPrompt);
        
        // Template buttons
        templateBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const template = templates[btn.dataset.template];
                if (template) {
                    // Apply template values
                    promptInput.value = template.prompt || '';
                    if (template.tone) toneSelect.value = template.tone;
                    if (template.style) styleSelect.value = template.style;
                    if (template.length) lengthSelect.value = template.length;
                    if (template.format) formatSelect.value = template.format;
                    
                    // Update UI
                    updatePreview();
                    updateCharCount();
                    updateWordCount();
                    
                    // Show success message
                    showToast(`Loaded "${template.name}" template`, 'success');
                    
                    // Auto-focus the input for better UX
                    promptInput.focus();
                }
            });
        });
        
        // Category filter
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                
                // Update active state
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Show/hide templates based on category
                document.querySelectorAll('.template-btn').forEach(templateBtn => {
                    if (category === 'all' || templateBtn.dataset.category === category) {
                        templateBtn.style.display = 'flex';
                    } else {
                        templateBtn.style.display = 'none';
                    }
                });
            });
        });
        
        // Theme toggle
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }
    }

    // Update character and word counts
    function updateCharCount() {
        if (!charCount) return;
        const count = promptInput.value.length;
        charCount.textContent = count;
    }
    
    function updateWordCount() {
        if (!wordCount) return;
        const text = promptInput.value.trim();
        const words = text ? text.split(/\s+/).length : 0;
        wordCount.textContent = words;
    }
    
    // Toggle between light and dark theme
    function toggleTheme() {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        const themeIcon = document.querySelector('.theme-toggle i');
        if (themeIcon) {
            themeIcon.classList.toggle('fa-moon', !isDark);
            themeIcon.classList.toggle('fa-sun', isDark);
        }
    }
    
    // Copy prompt to clipboard
    function copyToClipboard() {
        const textToCopy = preview.textContent;
        if (!textToCopy.includes('Your enhanced prompt')) {
            navigator.clipboard.writeText(textToCopy)
                .then(() => showToast('Prompt copied to clipboard!', 'success'))
                .catch(err => {
                    console.error('Failed to copy:', err);
                    showToast('Failed to copy to clipboard', 'error');
                });
        }
    }
    
    // Download prompt as file
    function downloadPrompt() {
        const textToSave = preview.textContent;
        if (!textToSave.includes('Your enhanced prompt')) {
            const blob = new Blob([textToSave], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `prompt-${new Date().toISOString().slice(0, 10)}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showToast('Prompt downloaded!', 'success');
        }
    }
    
    // Save prompt to history
    function savePrompt() {
        const prompt = promptInput.value.trim();
        if (!prompt) {
            showToast('Please enter a prompt to save', 'warning');
            return;
        }
        
        // Check if prompt already exists in history
        const existingIndex = promptHistory.findIndex(p => p.text === prompt);
        
        const promptData = {
            id: Date.now(),
            text: prompt,
            tone: toneSelect.value,
            style: styleSelect.value,
            length: lengthSelect.value,
            format: formatSelect.value,
            rating: currentRating,
            createdAt: new Date().toISOString()
        };
        
        // Update existing or add new
        if (existingIndex !== -1) {
            promptHistory[existingIndex] = promptData;
        } else {
            // Add to beginning of history array (most recent first)
            promptHistory.unshift(promptData);
            
            // Keep only the last 20 prompts
            if (promptHistory.length > 20) {
                promptHistory.pop();
            }
        }
        
        // Save to localStorage
        localStorage.setItem('promptHistory', JSON.stringify(promptHistory));
        localStorage.setItem('lastPrompt', prompt);
        
        // Update history display
        renderHistory();
        
        showToast('Prompt saved to history!', 'success');
    }
    
    // Render the history panel
    function renderHistory() {
        if (!historyPanel) return;
        
        if (promptHistory.length === 0) {
            historyPanel.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-history"></i>
                    <p>Your prompt history will appear here</p>
                </div>`;
            return;
        }
        
        const historyItems = promptHistory.map(prompt => `
            <div class="history-item" data-id="${prompt.id}">
                <div class="history-text">${truncateText(prompt.text, 80)}</div>
                <div class="history-meta">
                    <span class="history-date">${formatDate(prompt.createdAt)}</span>
                    <div class="history-rating">
                        ${Array(5).fill(0).map((_, i) => 
                            `<i class="fas fa-star${i < (prompt.rating || 0) ? ' active' : ''}" data-rating="${i + 1}"></i>`
                        ).join('')}
                    </div>
                </div>
                <button class="history-load" title="Load prompt">
                    <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        `).join('');
        
        historyPanel.innerHTML = `
            <div class="history-header">
                <h3>Prompt History</h3>
                <button id="clear-history" class="btn-text" title="Clear history">
                    <i class="fas fa-trash"></i> Clear
                </button>
            </div>
            <div class="history-list">
                ${historyItems}
            </div>`;
            
        // Add event listeners to history items
        document.querySelectorAll('.history-item').forEach(item => {
            const id = parseInt(item.dataset.id);
            const prompt = promptHistory.find(p => p.id === id);
            
            // Load prompt on click
            item.addEventListener('click', (e) => {
                if (!e.target.closest('.history-rating, .history-load')) {
                    loadPromptFromHistory(id);
                }
            });
            
            // Load button
            const loadBtn = item.querySelector('.history-load');
            if (loadBtn) {
                loadBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    loadPromptFromHistory(id);
                });
            }
            
            // Rating stars
            const stars = item.querySelectorAll('.history-rating i');
            stars.forEach((star, index) => {
                star.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const rating = index + 1;
                    updatePromptRating(id, rating);
                });
            });
        });
        
        // Clear history button
        const clearBtn = document.getElementById('clear-history');
        if (clearBtn) {
            clearBtn.addEventListener('click', clearHistory);
        }
    }
    
    // Load a prompt from history
    function loadPromptFromHistory(id) {
        const prompt = promptHistory.find(p => p.id === id);
        if (prompt) {
            promptInput.value = prompt.text;
            if (toneSelect) toneSelect.value = prompt.tone || 'professional';
            if (styleSelect) styleSelect.value = prompt.style || 'detailed';
            if (lengthSelect) lengthSelect.value = prompt.length || 'medium';
            if (formatSelect) formatSelect.value = prompt.format || 'paragraph';
            
            currentRating = prompt.rating || 0;
            updateStarRating(currentRating);
            updatePreview();
            updateCharCount();
            updateWordCount();
            
            showToast('Prompt loaded from history', 'success');
        }
    }
    
    // Update a prompt's rating
    function updatePromptRating(id, rating) {
        const prompt = promptHistory.find(p => p.id === id);
        if (prompt) {
            prompt.rating = prompt.rating === rating ? 0 : rating; // Toggle rating
            localStorage.setItem('promptHistory', JSON.stringify(promptHistory));
            renderHistory();
        }
    }
    
    // Clear all history
    function clearHistory() {
        if (confirm('Are you sure you want to clear your prompt history? This cannot be undone.')) {
            promptHistory = [];
            localStorage.removeItem('promptHistory');
            renderHistory();
            showToast('History cleared', 'info');
        }
    }
    
    // Update star rating UI
    function updateStarRating(rating) {
        if (!stars || !stars.length) return;
        
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.add('active');
                star.classList.replace('far', 'fas');
            } else {
                star.classList.remove('active');
                star.classList.replace('fas', 'far');
            }
        });
    }
    
    // Format date for display
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
    
    // Truncate text with ellipsis
    function truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    }
    
    // Clear the current prompt
    function clearPrompt() {
        promptInput.value = '';
        updatePreview();
        updateCharCount();
        updateWordCount();
        showToast('Prompt cleared', 'info');
    }
    
    // Export prompt (placeholder function)
    function exportPrompt() {
        // This could be enhanced to export in different formats or share options
        downloadPrompt(); // For now, just download as file
    }
    
    // Show toast notification
    function showToast(message, type = 'info') {
        // Create toast element if it doesn't exist
        let toast = document.getElementById('toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast';
            document.body.appendChild(toast);
        }
        
        toast.textContent = message;
        toast.className = `toast ${type}`;
        
        // Show toast
        setTimeout(() => {
            toast.classList.add('show');
            
            // Hide after delay
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }, 100);
    }
    
    // Score a prompt based on various factors
    function scorePrompt(prompt) {
        if (!prompt.trim()) return 0;
        
        let score = 50; // Base score
        const wordCount = prompt.trim().split(/\s+/).length;
        const charCount = prompt.length;
        const avgWordLength = charCount / Math.max(1, wordCount);
        
        // Length-based scoring
        if (wordCount < 5) score -= 20; // Too short
        else if (wordCount > 200) score += 10; // Detailed
        
        // Check for clarity indicators
        const clarityIndicators = [
            '?', 'what', 'how', 'why', 'when', 'where', 'explain', 'describe', 'list'
        ];
        
        const hasClarity = clarityIndicators.some(indicator => 
            prompt.toLowerCase().includes(indicator)
        );
        
        if (hasClarity) score += 15;
        
        // Check for context
        const contextMarkers = ['context:', 'background:', 'as a', 'i need', 'for the purpose of'];
        const hasContext = contextMarkers.some(marker => 
            prompt.toLowerCase().includes(marker)
        );
        
        if (hasContext) score += 15;
        
        // Check for specific instructions
        const instructionMarkers = ['steps:', 'format:', 'tone:', 'style:', 'include', 'exclude'];
        const hasInstructions = instructionMarkers.some(marker => 
            prompt.toLowerCase().includes(marker)
        );
        
        if (hasInstructions) score += 10;
        
        // Check for examples (good practice)
        if (prompt.toLowerCase().includes('example') || 
            prompt.includes('e.g.') || 
            prompt.includes('i.e.')) {
            score += 10;
        }
        
        // Penalize all caps
        if (prompt === prompt.toUpperCase() && wordCount > 5) {
            score -= 10;
        }
        
        // Ensure score is within bounds
        return Math.min(100, Math.max(0, Math.round(score)));
    }
    
    // Update the prompt score display
    function updatePromptScore(score) {
        // Calculate number of stars (1-5)
        const starCount = Math.ceil(score / 20);
        
        // Update star display
        stars.forEach((star, index) => {
            if (index < starCount) {
                star.classList.remove('far');
                star.classList.add('fas');
            } else {
                star.classList.remove('fas');
                star.classList.add('far');
            }
        });
        
        // Update effectiveness text
        const effectivenessText = document.getElementById('effectiveness-text');
        if (effectivenessText) {
            let text = '';
            if (score >= 80) text = 'Excellent';
            else if (score >= 60) text = 'Good';
            else if (score >= 40) text = 'Average';
            else if (score >= 20) text = 'Needs Improvement';
            else text = 'Poor';
            
            effectivenessText.textContent = text;
            effectivenessText.setAttribute('data-score', text);
            
            // Add animation for score update
            effectivenessText.style.animation = 'none';
            effectivenessText.offsetHeight; // Trigger reflow
            effectivenessText.style.animation = 'pulse 0.5s ease-in-out';
        }
    }

    // Update the preview with the enhanced prompt
    function updatePreview() {
        const prompt = promptInput.value.trim();
        const tone = toneSelect.value;
        const style = styleSelect.value;
        const length = lengthSelect.value;
        const format = formatSelect.value;

        if (prompt) {
            // Show loading state
            preview.innerHTML = '<div class="loading-preview"><i class="fas fa-spinner fa-spin"></i> Enhancing your prompt...</div>';
            
            // Use setTimeout to allow the UI to update before processing
            setTimeout(() => {
                try {
                    const enhanced = enhancePrompt(prompt, tone, style, length, format);
                    // Use marked.js to parse markdown
                    preview.innerHTML = marked.parse(enhanced);
                    preview.classList.remove('empty');
                    
                    // Add syntax highlighting to code blocks
                    document.querySelectorAll('pre code').forEach((block) => {
                        hljs.highlightBlock(block);
                    });
                    
                    // Update word and character counts
                    updateCharCount();
                    updateWordCount();
                    
                    // Score the prompt
                    const score = scorePrompt(prompt);
                    updatePromptScore(score);
                    
                    // Add smooth scrolling for section links
                    document.querySelectorAll('#preview a[href^="#"]').forEach(anchor => {
                        anchor.addEventListener('click', function(e) {
                            e.preventDefault();
                            const targetId = this.getAttribute('href');
                            const targetElement = document.querySelector(targetId);
                            if (targetElement) {
                                targetElement.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start'
                                });
                            }
                        });
                    });
                    
                } catch (error) {
                    console.error('Error enhancing prompt:', error);
                    preview.innerHTML = '<div class="error">Error enhancing prompt. Please try again.</div>';
                }
            }, 100);
        } else {
            preview.innerHTML = '<p class="placeholder">Your enhanced prompt will appear here...</p>';
            preview.classList.add('empty');
            updatePromptScore(0); // Reset score when no prompt
        }
    }

    // Copy to clipboard
    function copyToClipboard() {
        const textToCopy = preview.textContent;
        if (!textToCopy.includes('Your enhanced prompt')) {
            navigator.clipboard.writeText(textToCopy)
                .then(() => showFeedback('Prompt copied to clipboard!'))
                .catch(err => console.error('Failed to copy:', err));
        }
    }

    // Show feedback message
    function showFeedback(message) {
        const feedback = document.createElement('div');
        feedback.className = 'success-message';
        feedback.textContent = message;
        document.body.appendChild(feedback);

        // Trigger reflow
        feedback.offsetHeight;
        
        // Add visible class
        feedback.classList.add('visible');

        // Remove after animation
        setTimeout(() => {
            feedback.classList.remove('visible');
            setTimeout(() => feedback.remove(), 300);
        }, 2000);
    }

    // Apply template
    function applyTemplate(templateKey) {
        const template = templates[templateKey];
        if (template) {
            promptInput.value = template.prompt;
            promptInput.focus();
            updatePreview();
            showFeedback(`Applied ${template.name} template`);
        }
    }

            // Event Listeners
        promptInput.addEventListener('input', updatePreview);
        toneSelect.addEventListener('change', updatePreview);
        styleSelect.addEventListener('change', updatePreview);
        enhanceBtn.addEventListener('click', updatePreview);
        copyBtn.addEventListener('click', copyToClipboard);
        downloadBtn.addEventListener('click', downloadPrompt);
        saveBtn.addEventListener('click', savePrompt);
        clearBtn.addEventListener('click', clearPrompt);
        exportBtn.addEventListener('click', exportPrompt);

        // Add event listeners to template buttons
        templateBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const templateKey = btn.dataset.template;
                applyTemplate(templateKey);
            });
        });

        // Initialize star ratings
        stars.forEach((star, index) => {
            star.addEventListener('click', () => updatePromptRating(null, index + 1));
        });

        // Initialize the application
        init();
    });
})();
