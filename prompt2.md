Faça uma limpeza de segurança no repositório, seguindo só estes passos:

1. Rode `git status` e me mostre o que já está pendente antes de começar.

2. No .gitignore da RAIZ (não o da pasta app), acrescente as linhas abaixo, sem apagar nem duplicar o que já existe. A linha do secrets.py deve continuar lá.

.env
.env.*
!.env.example
.idea/

3. Tire a pasta .idea do Git, mantendo os arquivos no meu computador:

git rm -r --cached .idea

4. Confira e me mostre o resultado:
- `git ls-files .idea` não deve listar nada
- `git check-ignore -v .env secrets.py .idea/workspace.xml` deve mostrar uma regra para cada um
- a pasta .idea ainda deve existir no computador
- `git status`

Regras:
- NÃO faça commit nem push. Eu mesmo vou fazer.
- Não altere nenhum outro arquivo.
- Não abra nem mostre o conteúdo do secrets.py ou de arquivos .env.
- Não reescreva o histórico do Git.
- Explique cada passo em português, pois estou aprendendo.