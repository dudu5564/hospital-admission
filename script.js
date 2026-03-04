document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================================================
    // 1. Memória e Chunking (Máscaras de Input)
    // Reduz carga de memória de curto prazo agrupando os dados visualmente
    // =========================================================================
    
    const cpfInput = document.getElementById('cpf');
    const telInput = document.getElementById('telefone');

    // Máscara de CPF: 000.000.000-00
    cpfInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é número
        
        if (value.length > 3) value = value.replace(/^(\d{3})(\d)/, '$1.$2');
        if (value.length > 6) value = value.replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
        if (value.length > 9) value = value.replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d{1,2})/, '$1.$2.$3-$4');
        
        e.target.value = value;
    });

    // Máscara de Telefone: (00) 00000-0000 ou (00) 0000-0000
    telInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 2) value = value.replace(/^(\d{2})(\d)/, '($1) $2');
        if (value.length > 7) value = value.replace(/(\d{4,5})(\d{4})/, '$1-$2');
        
        e.target.value = value;
    });

    // =========================================================================
    // 2. Redução de Carga Estranha (Progressive Disclosure)
    // Oculta informações não-críticas até que sejam relevantes
    // =========================================================================
    
    const checkboxAlergia = document.getElementById('tem-alergia');
    const containerAlergiasDetails = document.getElementById('alergias-detalhes');
    const inputAlergias = document.getElementById('alergias');

    checkboxAlergia.addEventListener('change', (e) => {
        if (e.target.checked) {
            containerAlergiasDetails.classList.add('is-visible');
            inputAlergias.setAttribute('required', 'true');
            inputAlergias.focus(); // Foco automático para guiar a atenção
        } else {
            containerAlergiasDetails.classList.remove('is-visible');
            inputAlergias.removeAttribute('required');
            inputAlergias.value = ''; // Limpa se desmarcar
            // Remove estado de erro se exisitr e o cara desmarcar
            containerAlergiasDetails.classList.remove('has-error');
        }
    });

    // =========================================================================
    // 3. Validação e Redundância Visual (Mensagens de Erro)
    // Previne daltonismo usando borda + ícone + texto explicativo
    // =========================================================================
    
    const form = document.getElementById('admissionForm');
    const requiredInputs = form.querySelectorAll('input[required], textarea[required]');

    // Função para exibir/remover erros
    const toggleError = (input, show) => {
        const wrapper = input.closest('.input-wrapper');
        if (show) {
            wrapper.classList.add('has-error');
        } else {
            wrapper.classList.remove('has-error');
        }
    };

    // Validação real-time ao perder o foco (blur)
    requiredInputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (!input.value.trim()) {
                toggleError(input, true);
            } else {
                toggleError(input, false);
            }
        });
        
        // Remove o erro assim que começar a digitar de novo
        input.addEventListener('input', () => {
            if (input.closest('.input-wrapper').classList.contains('has-error')) {
                toggleError(input, false);
            }
        });
    });

    // Submissão do Formulário
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        let firstInvalidInput = null;

        // Re-avalia campo a campo (necessário pq o Alergias pode ganhar o 'required' on the fly)
        const currentRequiredInputs = form.querySelectorAll('input[required], textarea[required]');

        currentRequiredInputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                toggleError(input, true);
                if (!firstInvalidInput) firstInvalidInput = input;
            }
        });

        // Validação mínima de CPF (só tamanho pra simplificar o ex)
        if (cpfInput.value.length < 14 && cpfInput.value.trim() !== '') {
            isValid = false;
            toggleError(cpfInput, true);
            if (!firstInvalidInput) firstInvalidInput = cpfInput;
        }

        if (isValid) {
            // Sucesso
            alert('Admissão registrada com sucesso!\nObrigado por priorizar os fluxos de Interação Humano-Computador.');
            form.reset();
            // Reseta também o progressive disclosure
            containerAlergiasDetails.classList.remove('is-visible');
            inputAlergias.removeAttribute('required');
        } else {
            // Move o foco para o primeiro erro para facilitar a vida do usuário
            firstInvalidInput.focus();
        }
    });
});
