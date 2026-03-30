        const menuData = [
            { id: 1, cat: 'frescas', nome: 'Massa para Lasanha', preco: 44.90, desc: 'Preço por KG' },
            { id: 2, cat: 'frescas', nome: 'Espaguete / Talharim', preco: 44.90, desc: 'Preço por KG' },
            { id: 3, cat: 'frescas', nome: 'Gnochi', preco: 54.90, desc: 'Preço por KG' },
            { id: 4, cat: 'frescas', nome: 'Ravioli Carne ou Ricota', preco: 55.90, desc: 'Preço por KG' },
            { id: 5, cat: 'frescas', nome: 'Ravioli Verde de Ricota', preco: 57.90, desc: 'Preço por KG' },
            { id: 6, cat: 'frescas', nome: 'Capelete', preco: 55.90, desc: 'Preço por KG' },
            { id: 7, cat: 'prontas', nome: 'Lasanha Pronta', preco: 67.90, desc: 'Preço por KG · Molho sugo, bolonhesa, branco ou rosé disponíveis' },
            { id: 8, cat: 'prontas', nome: 'Canelone Pronto', preco: 67.90, desc: 'Preço por KG · Molho sugo, bolonhesa, branco ou rosé disponíveis' },
            { id: 9, cat: 'prontas', nome: 'Rondele Pronto', preco: 69.90, desc: 'Preço por KG · Molho sugo, bolonhesa, branco ou rosé disponíveis' },
            { id: 10, cat: 'prontas', nome: 'Gnochi Pronto', preco: 61.90, desc: 'Preço por KG · Molho sugo, bolonhesa, branco ou rosé disponíveis' },
            { id: 11, cat: 'prontas', nome: 'Ravioli Carne ou Ricota Pronto', preco: 63.90, desc: 'Preço por KG · Molho sugo, bolonhesa, branco ou rosé disponíveis' },
            { id: 12, cat: 'prontas', nome: 'Espaguete / Talharim Pronto', preco: 49.90, desc: 'Preço por KG · Molho sugo, bolonhesa, branco ou rosé disponíveis' },
            { id: 20, cat: 'prontas', nome: 'Ravioli Verde Pronto', preco: 64.90, desc: 'Preço por KG · Molho sugo, bolonhesa, branco ou rosé disponíveis' },
            { id: 49, cat: 'prontas', nome: 'Panquecas', preco: 55.90, desc: 'Preço por KG · Sabores: Carne, Frango ou Palmito · Molho sugo, bolonhesa, branco ou rosé disponíveis' },
            { id: 13, cat: 'carnes', nome: 'Lagarto Acebolado', preco: 98.90, desc: 'Preço por KG' },
            { id: 14, cat: 'carnes', nome: 'Carne ao molho de Cerveja Preta', preco: 91.90, desc: 'Preço por KG' },
            { id: 15, cat: 'carnes', nome: 'Lombo ou Costela Suína', preco: 91.90, desc: 'Preço por KG' },
            { id: 16, cat: 'carnes', nome: 'Frango Assado Simples', preco: 44.00, desc: 'Unidade' },
            { id: 17, cat: 'carnes', nome: 'Frango Assado Recheado', preco: 46.00, desc: 'Unidade' },
            { id: 18, cat: 'carnes', nome: 'Meio Frango', preco: 28.00, desc: 'Unidade' },
            { id: 19, cat: 'carnes', nome: 'Maionese ou Farofa', preco: 57.90, desc: 'Preço por KG' },
            { id: 21, cat: 'frios', nome: 'Mussarela', preco: 72.90, desc: 'Preço por KG' },
            { id: 22, cat: 'frios', nome: 'Queijo Prato', preco: 82.90, desc: 'Preço por KG' },
            { id: 23, cat: 'frios', nome: 'Presunto', preco: 76.00, desc: 'Preço por KG' },
            { id: 24, cat: 'frios', nome: 'Peito de Peru', preco: 130.00, desc: 'Preço por KG' },
            { id: 25, cat: 'pizzas', nome: 'Massa Pizza Média ou Grande', preco: 38.00, desc: 'Preço por KG' },
            { id: 26, cat: 'pizzas', nome: 'Massa Pizza Pequena (10 unid.)', preco: 48.00, desc: 'Pacote' },
            { id: 27, cat: 'tortas-salgadas', nome: 'Torta Frango ou Palmito', preco: 42.00, desc: 'Unidade' },
            { id: 28, cat: 'tortas-salgadas', nome: 'Torta de Camarão', preco: 53.00, desc: 'Unidade' },
            { id: 29, cat: 'tortas-salgadas', nome: 'Fogazas', preco: 35.00, desc: 'Unidade' },
            { id: 30, cat: 'doces', nome: 'Torta de Limão', preco: 45.00, desc: 'Unidade' },
            { id: 31, cat: 'doces', nome: 'Torta Ricota (Pastiera)', preco: 45.00, desc: 'Unidade' },
            { id: 32, cat: 'doces', nome: 'Torta de Morango', preco: 48.90, desc: 'Unidade' },
            { id: 33, cat: 'doces', nome: 'Torta Banana (Banoffe)', preco: 48.90, desc: 'Unidade' },
            { id: 34, cat: 'doces', nome: 'Pudim de Leite Condensado', preco: 35.00, desc: 'Unidade' },
            { id: 35, cat: 'doces', nome: 'Mil Folhas', preco: 46.00, desc: 'Preço por KG' },
            { id: 36, cat: 'doces', nome: 'Bombas', preco: 12.00, desc: 'Unidade' },
            { id: 37, cat: 'doces', nome: 'Quindim', preco: 13.00, desc: 'Unidade' },
            { id: 38, cat: 'doces', nome: 'Mini Quindim (Caixa com 4)', preco: 20.00, desc: 'Caixa' },
            { id: 39, cat: 'doces', nome: 'Fatia de Tortas ou Pudim', preco: 10.00, desc: 'Unidade' },
            { id: 40, cat: 'doces', nome: 'Brigadeiro / Queijadinha', preco: 6.00, desc: 'Unidade' },

            // SALGADOS
            { id: 41, cat: 'salgados', nome: 'Fogazza', preco: 35.00, desc: 'Unidade · Terças e Quintas · Sabores: Calabresa e queijo, Presunto e queijo, Ricota com espinafre' },
            { id: 42, cat: 'salgados', nome: 'Salgados Fritos', preco: 6.00, desc: 'Unidade · Pastel de Carne, Queijo ou Palmito · Kibe · Coxinha' },
            { id: 43, cat: 'salgados', nome: 'Salgados Assados', preco: 6.00, desc: 'Unidade · Esfihas de Carne, Calabresa ou Ricota · Mistinho de Presunto e Queijo · Croissant: Catupiry, Presunto e Queijo · Pão de queijo' },
            { id: 44, cat: 'salgados', nome: 'Espeto de Frango', preco: 10.00, desc: 'Unidade' },
            { id: 45, cat: 'salgados', nome: 'Cento de Salgados Festa', preco: 130.00, desc: 'Cento · Fritos e Assados para festas · Sob encomenda (2 dias de antecedência)' },
            { id: 46, cat: 'salgados', nome: 'Meio Cento de Salgados Festa', preco: 85.00, desc: 'Meio Cento · Fritos e Assados para festas · Sob encomenda (2 dias de antecedência)' },

            // MOLHOS
            { id: 47, cat: 'molhos', nome: 'Molho Pote P', preco: 15.00, desc: 'Pote Pequeno · Sabores: Sugo, Bolonhesa, Branco ou Rosé' },
            { id: 48, cat: 'molhos', nome: 'Molho Pote G', preco: 30.00, desc: 'Pote Grande · Sabores: Sugo, Bolonhesa, Branco ou Rosé' }
        ];

        function renderProducts(filterCat = 'todas') {
            const grid = document.getElementById('product-grid');
            grid.innerHTML = '';
            const filtered = filterCat === 'todas' ? menuData : menuData.filter(p => p.cat === filterCat);
            filtered.forEach(p => {
                grid.innerHTML += `
                    <div class="product-card">
                        <div>
                            <h3>${p.nome}</h3>
                            <p>${p.desc}</p>
                        </div>
                        <div>
                            <span class="product-price">R$ ${p.preco.toFixed(2).replace('.', ',')}</span>
                        </div>
                    </div>`;
            });
        }

        window.filter = function(cat, btn) {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(cat);
        };

        renderProducts();

        // ==================== PAINEL ADMIN ====================
        const SENHA_ADMIN = 'geni2026';

        // Carrega itens salvos ou usa os padrão
        function getMenuAtual() {
            const saved = localStorage.getItem('geni_menu');
            return saved ? JSON.parse(saved) : menuData;
        }

        function salvarMenu(dados) {
            localStorage.setItem('geni_menu', JSON.stringify(dados));
        }

        // Sobrescreve renderProducts para usar dados do localStorage
        const _renderOriginal = renderProducts;
        window.renderProducts = function(filterCat = 'todas') {
            const menu = getMenuAtual();
            const grid = document.getElementById('product-grid');
            grid.innerHTML = '';
            const filtered = filterCat === 'todas' ? menu : menu.filter(p => p.cat === filterCat);
            if (filtered.length === 0) {
                grid.innerHTML = '<p style="text-align:center;color:#aaa;padding:40px;">Nenhum item nesta categoria.</p>';
                return;
            }
            filtered.forEach(p => {
                grid.innerHTML += `
                    <div class="product-card">
                        <div>
                            <h3>${p.nome}</h3>
                            <p>${p.desc}</p>
                        </div>
                        <div>
                            <span class="product-price">R$ ${p.preco.toFixed(2).replace('.', ',')}</span>
                        </div>
                    </div>`;
            });
        };

        // Recarrega o cardápio com dados do localStorage
        renderProducts();

        // LOGIN
        window.abrirAdmin = function() {
            const el = document.getElementById('modal-login');
            el.style.display = 'flex';
            setTimeout(() => document.getElementById('input-senha').focus(), 100);
        };

        window.fecharLogin = function() {
            document.getElementById('modal-login').style.display = 'none';
            document.getElementById('input-senha').value = '';
            document.getElementById('erro-senha').style.display = 'none';
        };

        window.verificarSenha = function() {
            const val = document.getElementById('input-senha').value;
            if (val === SENHA_ADMIN) {
                fecharLogin();
                abrirPainel();
            } else {
                document.getElementById('erro-senha').style.display = 'block';
                document.getElementById('input-senha').value = '';
                document.getElementById('input-senha').focus();
            }
        };

        // PAINEL
        window.abrirPainel = function() {
            document.getElementById('painel-admin').style.display = 'block';
            document.body.style.overflow = 'hidden';
            renderAdmin();
        };

        window.sairAdmin = function() {
            document.getElementById('painel-admin').style.display = 'none';
            document.body.style.overflow = '';
            cancelarEdicao();
        };

        const catLabels = {
            frescas: 'Massas Frescas', prontas: 'Massas Prontas',
            carnes: 'Carnes & Assados', frios: 'Frios',
            pizzas: 'Massas de Pizza', 'tortas-salgadas': 'Tortas Salgadas',
            salgados: 'Salgados', molhos: 'Molhos',
            doces: 'Doces & Tortas'
        };

        window.renderAdmin = function() {
            const menu = getMenuAtual();
            const filtro = document.getElementById('filtro-admin').value;
            const lista = document.getElementById('admin-lista');
            const itens = filtro === 'todas' ? menu : menu.filter(p => p.cat === filtro);

            if (itens.length === 0) {
                lista.innerHTML = '<p style="text-align:center;color:#aaa;padding:30px;">Nenhum item encontrado.</p>';
                return;
            }

            lista.innerHTML = itens.map(p => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid #f0f0f0;">
                    <div style="flex:1;">
                        <div style="font-weight:700;font-size:14px;color:#1A1A1A;">${p.nome}</div>
                        <div style="font-size:12px;color:#888;margin-top:2px;">
                            <span style="background:#fff0f0;color:#E30613;padding:2px 8px;border-radius:20px;font-weight:600;margin-right:6px;">R$ ${p.preco.toFixed(2).replace('.', ',')}</span>
                            <span style="background:#f5f5f5;color:#666;padding:2px 8px;border-radius:20px;">${catLabels[p.cat] || p.cat}</span>
                        </div>
                    </div>
                    <div style="display:flex;gap:8px;margin-left:12px;">
                        <button onclick="editarItem(${p.id})" style="background:#fff8e1;border:none;padding:8px 14px;border-radius:8px;font-weight:700;color:#f59e0b;cursor:pointer;font-size:13px;">✏️ Editar</button>
                        <button onclick="excluirItem(${p.id})" style="background:#fff0f0;border:none;padding:8px 14px;border-radius:8px;font-weight:700;color:#E30613;cursor:pointer;font-size:13px;">🗑️ Excluir</button>
                    </div>
                </div>
            `).join('');
        };

        window.salvarItem = function() {
            const nome = document.getElementById('form-nome').value.trim();
            const preco = parseFloat(document.getElementById('form-preco').value);
            const cat = document.getElementById('form-cat').value;
            const desc = document.getElementById('form-desc').value.trim();
            const editId = document.getElementById('edit-id').value;

            if (!nome || isNaN(preco) || !desc) {
                alert('Preencha todos os campos!');
                return;
            }

            let menu = getMenuAtual();

            if (editId) {
                // Editar existente
                const idx = menu.findIndex(p => p.id == editId);
                if (idx !== -1) {
                    menu[idx] = { ...menu[idx], nome, preco, cat, desc };
                }
            } else {
                // Novo item
                const novoId = Math.max(...menu.map(p => p.id)) + 1;
                menu.push({ id: novoId, cat, nome, preco, desc });
            }

            salvarMenu(menu);
            cancelarEdicao();
            renderAdmin();
            renderProducts();

            // Feedback visual
            const btn = document.querySelector('[onclick="salvarItem()"]');
            const original = btn.innerText;
            btn.innerText = '✅ Salvo!';
            btn.style.background = '#22c55e';
            setTimeout(() => { btn.innerText = original; btn.style.background = '#E30613'; }, 1500);
        };

        window.editarItem = function(id) {
            const menu = getMenuAtual();
            const item = menu.find(p => p.id === id);
            if (!item) return;

            document.getElementById('edit-id').value = id;
            document.getElementById('form-nome').value = item.nome;
            document.getElementById('form-preco').value = item.preco;
            document.getElementById('form-cat').value = item.cat;
            document.getElementById('form-desc').value = item.desc;
            document.getElementById('form-titulo').innerText = '✏️ Editando Item';
            document.getElementById('btn-cancelar-edicao').style.display = 'inline-block';

            // Scroll até o formulário
            document.getElementById('form-titulo').scrollIntoView({ behavior: 'smooth', block: 'center' });
        };

        window.cancelarEdicao = function() {
            document.getElementById('edit-id').value = '';
            document.getElementById('form-nome').value = '';
            document.getElementById('form-preco').value = '';
            document.getElementById('form-desc').value = '';
            document.getElementById('form-cat').value = 'frescas';
            document.getElementById('form-titulo').innerText = '➕ Adicionar Novo Item';
            document.getElementById('btn-cancelar-edicao').style.display = 'none';
        };

        window.excluirItem = function(id) {
            const menu = getMenuAtual();
            const item = menu.find(p => p.id === id);
            if (!item) return;
            if (!confirm(`Excluir "${item.nome}"? Esta ação não pode ser desfeita.`)) return;
            const novo = menu.filter(p => p.id !== id);
            salvarMenu(novo);
            renderAdmin();
            renderProducts();
        };
        // ==================== FIM ADMIN ====================
