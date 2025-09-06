/**
 * Syntax Highlighting for JSON with Comments
 * Enhanced highlighter to improve code display and usability
 */

// Make the function available globally for main script.js to call
function setupCodeHighlighting() {
    // Find all JSON code blocks
    const codeBlocks = document.querySelectorAll('code.language-json');
    if (!codeBlocks.length) return;
    
    // Process each code block
    codeBlocks.forEach(codeBlock => {
        // Skip if already processed
        if (codeBlock.classList.contains('highlighted')) return;
        
        let code = codeBlock.innerHTML;
        
        // Clean up any existing spans (in case of re-processing)
        code = code.replace(/<\/?span[^>]*>/g, '');
        
        // Highlight comments (both single-line and multi-line)
        code = code.replace(
            /(\/\/.*?$|\/\*[\s\S]*?\*\/)/gm, 
            '<span class="comment">$1</span>'
        );
        
        // Highlight property names
        code = code.replace(
            /"([^"]+)"(?=\s*:)/g, 
            '"<span class="property">$1</span>"'
        );
        
        // Highlight strings (but not property names)
        code = code.replace(
            /"([^"\\]*(\\.[^"\\]*)*)"(?!\s*:)/g, 
            '"<span class="string">$1</span>"'
        );
        
        // Highlight numbers
        code = code.replace(
            /\b(\d+(?:\.\d+)?)\b/g, 
            '<span class="number">$1</span>'
        );
        
        // Highlight booleans
        code = code.replace(
            /\b(true|false)\b/g, 
            '<span class="boolean">$1</span>'
        );
        
        // Highlight null values
        code = code.replace(
            /\b(null)\b/g, 
            '<span class="null">$1</span>'
        );
        
        // Highlight structural syntax
        code = code.replace(
            /(\{|\}|\[|\]|,|:)/g,
            '<span class="syntax">$1</span>'
        );
        
        // Apply highlighting
        codeBlock.innerHTML = code;
        codeBlock.classList.add('highlighted');
    });
    
    // Add a copy button to code blocks (if not already added)
    document.querySelectorAll('.code-block').forEach(block => {
        // Check if copy button already exists
        if (block.querySelector('.copy-code-btn')) return;
        
        const copyButton = document.createElement('button');
        copyButton.className = 'copy-code-btn';
        copyButton.innerHTML = '<i class="fas fa-copy"></i>';
        copyButton.title = 'Copy to clipboard';
        copyButton.setAttribute('aria-label', 'Copy code to clipboard');
        
        copyButton.addEventListener('click', () => {
            const code = block.querySelector('code');
            const text = code.textContent.trim();
            
            navigator.clipboard.writeText(text).then(() => {
                // Show success state
                copyButton.innerHTML = '<i class="fas fa-check"></i>';
                copyButton.classList.add('copied');
                
                // Reset after 2 seconds
                setTimeout(() => {
                    copyButton.innerHTML = '<i class="fas fa-copy"></i>';
                    copyButton.classList.remove('copied');
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy code: ', err);
                copyButton.innerHTML = '<i class="fas fa-times"></i>';
                setTimeout(() => {
                    copyButton.innerHTML = '<i class="fas fa-copy"></i>';
                }, 2000);
            });
        });
        
        block.appendChild(copyButton);
    });
}

// Run setup on DOMContentLoaded
document.addEventListener('DOMContentLoaded', setupCodeHighlighting);

// Also run on window load to ensure all code blocks are processed
window.addEventListener('load', setupCodeHighlighting);
