// =========================================================================
// SABORES DE PALHAS ITALIANAS (CLÁSSICAS E CREMOSAS)
// =========================================================================
// COMO DESATIVAR UM SABOR TEMPORARIAMENTE:
//   Basta trocar "ativo: true" por "ativo: false" no sabor desejado.
//   O sabor fica oculto automaticamente tanto no Catálogo de Eventos quanto
//   no Catálogo de Natal, mas continua salvo aqui para reativar quando quiser!
//   Todas as contagens de sabores nos sites são atualizadas sozinhas.
// =========================================================================

window.SABORES_PALHAS = {
    classicas: [
        { nome: "Ameixa", ativo: false },
        { nome: "Amendoim", ativo: false },
        { nome: "Banoffee", ativo: false },
        { nome: "Beijinho", ativo: false },
        { nome: "Café", ativo: false },
        { nome: "Chocolate", ativo: true },
        { nome: "Delícia de Abacaxi", ativo: false },
        { nome: "Doce de Leite", ativo: true },
        { nome: "Morango", ativo: false },
        { nome: "Mousse de Limão", ativo: false },
        { nome: "Mousse de Maracujá", ativo: false },
        { nome: "Ninho", ativo: true },
        { nome: "Oreo", ativo: true },
        { nome: "Romeu e Julieta", ativo: false },
        { nome: "Ninho com Nutella", ativo: true, destaque: true, preco: "+ R$ 0,50" }
    ],
    cremosas: [
        { nome: "Ameixa", ativo: false },
        { nome: "Banoffee", ativo: false },
        { nome: "Beijinho", ativo: false },
        { nome: "Chocolate", ativo: true },
        { nome: "Delícia de Abacaxi", ativo: false },
        { nome: "Doce de Leite", ativo: true },
        { nome: "Morango", ativo: false },
        { nome: "Mousse de Limão", ativo: false },
        { nome: "Mousse de Maracujá", ativo: false },
        { nome: "Ninho", ativo: true },
        { nome: "Oreo", ativo: true },
        { nome: "Romeu e Julieta", ativo: false },
        { nome: "Ninho com Nutella", ativo: true, destaque: true, preco: "+ R$ 1,00" }
    ]
};

// Retorna os sabores ativos filtrados
window.getSaboresAtivos = function () {
    const data = window.SABORES_PALHAS || { classicas: [], cremosas: [] };
    return {
        classicas: (data.classicas || []).filter(function (s) { return s.ativo !== false; }),
        cremosas: (data.cremosas || []).filter(function (s) { return s.ativo !== false; })
    };
};

// Retorna as contagens atuais de sabores ativos
window.getSaboresCounts = function () {
    const ativos = window.getSaboresAtivos();
    return {
        classicas: ativos.classicas.length,
        cremosas: ativos.cremosas.length
    };
};

// Renderiza o modal de sabores e atualiza todos os contadores na página
window.renderSaboresPalhas = function () {
    const ativos = window.getSaboresAtivos();

    function escapeText(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function renderGroup(list, tagsId, countId, sectionId) {
        const tagsEl = document.getElementById(tagsId);
        const countEl = document.getElementById(countId);
        const sectionEl = document.getElementById(sectionId);

        if (sectionEl) {
            sectionEl.style.display = list.length > 0 ? '' : 'none';
        }
        if (countEl) {
            countEl.textContent = list.length + (list.length === 1 ? ' Sabor' : ' Sabores');
        }
        if (tagsEl) {
            tagsEl.innerHTML = list.map(function (s) {
                const cls = s.destaque ? 'flavor-tag highlight' : 'flavor-tag';
                const precoHtml = s.preco
                    ? ' <span style="font-weight: 700;">(' + escapeText(s.preco) + ')</span>'
                    : '';
                return '<span class="' + cls + '">' + escapeText(s.nome) + precoHtml + '</span>';
            }).join('');
        }
    }

    renderGroup(ativos.classicas, 'saboresClassicasTags', 'saboresClassicasCount', 'saboresClassicasSection');
    renderGroup(ativos.cremosas, 'saboresCremosasTags', 'saboresCremosasCount', 'saboresCremosasSection');

    // Atualiza qualquer contador inline com data-sabores-count="classicas" ou "cremosas"
    document.querySelectorAll('[data-sabores-count="classicas"]').forEach(function (el) {
        el.textContent = ativos.classicas.length;
    });
    document.querySelectorAll('[data-sabores-count="cremosas"]').forEach(function (el) {
        el.textContent = ativos.cremosas.length;
    });
};

document.addEventListener('DOMContentLoaded', window.renderSaboresPalhas);
