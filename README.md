# Canon PowerShot SX720 HS · RAW + JPEG

Experiências com Canon Basic e um cartão SD na **SX720 HS com firmware GM1.10A**. O objetivo é guardar o RAW correspondente a cada JPEG. Por enquanto, é preciso ativar o script manualmente após o disparo. A captura automática continua em aberto.

| Versão | Resultado |
| --- | --- |
| [Teste 01](teste01/) | Captura parcial na câmara. Recuperaram-se as 2 172 linhas inferiores de 3 950 (55%). |
| [Teste 02](teste02/) | Novo início de leitura e um ficheiro por ativação. O conversor passou os testes sintéticos em Node.js 24. Falta confirmar a imagem na câmara. |

## Repetir o teste 02

Descarrega e extrai o repositório no computador. Abre [Abrir_primeiro.html](teste02/Abrir_primeiro.html) localmente no Edge ou Chrome para ler o guia e usar o conversor offline.

**Experimental.** O script pode bloquear a câmara. Usa uma bateria carregada e um cartão suplente com cópia de segurança, pelo menos 250 MB livres e SCRIPT já ativo. Não instales firmware nem uses estes scripts noutros modelos ou versões.

1. Na raiz do cartão já preparado, mantém o ficheiro [script.req](teste02/Cartao/script.req) e substitui apenas [autotest.m](teste02/Cartao/autotest.m). Retira eventuais ficheiros FI2 e extend.m.
2. Fotografa uma cena bem iluminada com detalhes distintos no topo e na base. Usa P, 4:3, L, disparo único, sem flash nem zoom digital.
3. Depois de o JPEG ficar gravado e a imagem em direto regressar, mantém FUNC./SET premido, prime uma vez o botão do flash à direita da roda traseira e solta ambos.
4. Espera pelo menos um minuto e até terminar a atividade do cartão. Desliga normalmente antes de retirar o cartão. Em caso de bloqueio, não repitas o teste nem interrompas uma gravação.
5. Cria a pasta local `entrada/` e copia para lá o novo `R72001.RAW` a `R72005.RAW`, o `R720.LOG` e o JPEG original do mesmo disparo em DCIM. O número do RAW conta ativações. Duas ativações podem guardar a mesma foto.

## Verificar no computador

Na raiz do projeto, com Node.js 22 ou 24 e sem dependências npm, executa

```sh
node ferramentas/testar.mjs
node ferramentas/analisar.mjs
```

O primeiro comando testa o conversor com dados sintéticos. O segundo verifica tamanho, duplicados e continuidade por terços. Sem capturas, o resultado esperado é «pendente».

Abre o RAW no conversor e compara-o com o JPEG. Confirma a cena, o enquadramento e a ausência de faixas, repetições ou zonas trocadas. Mesmo com **31 663 200 bytes** e pontuação favorável, a imagem pode pertencer a um disparo anterior. Só depois de confirmar a imagem completa deves exportar o DNG experimental e verificá-lo num leitor independente.

**Privacidade.** Os RAW podem conter outros dados da memória. Mantém fotografias, ROM, novos registos e resultados fora do GitHub.

Consulta o [diário técnico](docs/progresso.md) para rever o alinhamento, reproduzir o DNG parcial ou diagnosticar falhas.
