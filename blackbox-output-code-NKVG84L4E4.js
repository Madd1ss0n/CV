document.getElementById('generate-btn').addEventListener('click', function() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const linkedin = document.getElementById('linkedin').value;
    const summary = document.getElementById('summary').value;
    const experience = document.getElementById('experience').value.split('\n').map(item => `<li>${item}</li>`).join('');
    const education = document.getElementById('education').value.split('\n').map(item => `<li>${item}</li>`).join('');
    const skills = document.getElementById('skills').value.split(',').map(skill => `<li>${skill.trim()}</li>`).join('');
    
    const resumeHTML = `
        <h3>${name}</h3>
        <p><strong>Email:</strong> ${email} | <strong>Telefone:</strong> ${phone}${linkedin ? ` | <strong>LinkedIn:</strong> <a href="${linkedin}">${linkedin}</a>` : ''}</p>
        <h4>Resumo Profissional</h4>
        <p>${summary}</p>
        <h4>Experiência</h4>
        <ul>${experience}</ul>
        <h4>Educação</h4>
        <ul>${education}</ul>
        <h4>Habilidades</h4>
        <ul>${skills}</ul>
    `;
    
    document.getElementById('resume-content').innerHTML = resumeHTML;
    document.getElementById('resume-output').style.display = 'block';
});

document.getElementById('print-btn').addEventListener('click', function() {
    window.print(); // Permite imprimir ou salvar como PDF
});