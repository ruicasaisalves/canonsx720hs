# Diário de testes · Canon SX720 HS

[Voltar ao guia](../README.md)

## Teste 01 · recuperação parcial

A primeira ativação criou dois ficheiros. As duas seguintes pararam porque os nomes já existiam. Apenas o primeiro permitiu recuperar parte da cena após corrigir o alinhamento. O conversor original da versão 01 não faz essa correção.

O registo da experiência indica que o LibRaw conseguiu ler o DNG parcial. O topo da fotografia continua em falta. A reprodução desse resultado depende de dados privados e ficou fora desta publicação.

## Teste 02 · validação pendente

O [script atual](../teste02/Cartao/autotest.m) muda o início da leitura e procura o primeiro de cinco nomes disponíveis. O [conversor](../teste02/Abrir_primeiro.html) analisa separadamente o topo, o centro e a base. A cor e o recorte ainda são provisórios.

| Sinal | Verificação |
| --- | --- |
| Sem registo | Verificar a ativação do script e a preparação do cartão. |
| Model mismatch ou Version mismatch | Parar e confirmar modelo e firmware. |
| SD open error ou SD write error | Verificar espaço livre e acesso de escrita no cartão. |
| 5 files - stop | Preservar os cinco ficheiros antes de libertar os nomes. |
| Imagem inconclusiva | Comparar com uma cena bem iluminada e com textura. Evitar alterar os limiares para forçar a aprovação. |
| RAW repetido | Confirmar se houve novo disparo entre ativações. |

## Antes de automatizar

- [x] Testar o conversor com imagem sintética e ruído em Node.js 24.
- [ ] Verificar a correspondência RAW/JPEG em duas cenas distintas.
- [ ] Repetir com disparos sucessivos e depois de reiniciar a câmara.
- [ ] Abrir o DNG num leitor independente e comparar valores e enquadramento.

A análise local não encontrou capturas novas. Os testes no computador não validam a execução na câmara.
