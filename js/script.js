document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.innerHTML = '☰';
    mobileMenuBtn.className = 'btn btn-primary';
    mobileMenuBtn.style.display = 'none'; // Only show on mobile via CSS if needed, but here we do logic

    // In a real responsive navbar, we'd toggle a class. 
    // For this simple version, we'll let CSS handle the responsive display 
    // or add a simple toggle for the .nav-links if we added a button to HTML.

    // Solution Accordion
    const solutionHeaders = document.querySelectorAll('.solution-header');

    solutionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            content.classList.toggle('show');

            // Toggle icon or state if needed
            const icon = header.querySelector('.toggle-icon');
            if (icon) {
                icon.textContent = content.classList.contains('show') ? '−' : '+';
            }
        });
    });

    // Copy Code
    const codeBlocks = document.querySelectorAll('pre');
    codeBlocks.forEach(block => {
        const copyBtn = document.createElement('button');
        copyBtn.textContent = 'Copy';
        copyBtn.className = 'btn btn-primary';
        copyBtn.style.position = 'absolute';
        copyBtn.style.top = '0.5rem';
        copyBtn.style.right = '0.5rem';
        copyBtn.style.padding = '0.25rem 0.5rem';
        copyBtn.style.fontSize = '0.8rem';

        // Wrap pre in relative container
        const wrapper = document.createElement('div');
        wrapper.style.position = 'relative';
        block.parentNode.insertBefore(wrapper, block);
        wrapper.appendChild(block);
        wrapper.appendChild(copyBtn);

        copyBtn.addEventListener('click', () => {
            const code = block.querySelector('code').innerText;
            navigator.clipboard.writeText(code).then(() => {
                copyBtn.textContent = 'Copied!';
                setTimeout(() => copyBtn.textContent = 'Copy', 2000);
            });
        });
    });

    // Quiz Reveal Button
    const revealBtns = document.querySelectorAll('.reveal-btn');
    revealBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const answer = btn.nextElementSibling;
            if (answer.style.display === 'none' || answer.style.display === '') {
                answer.style.display = 'block';
                btn.textContent = 'Ẩn đáp án';
            } else {
                answer.style.display = 'none';
                btn.textContent = 'Xem đáp án';
            }
        });
    });
});
