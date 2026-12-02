export const COR_PESSOA = { nathalia: '#F472B6', alisson: '#818CF8', familia: '#6EE7B7' };
const NOMES_AVATAR = { ...NOMES_PESSOAS, familia: 'Nat e Ali' };
const INICIAIS_AVATAR = { nathalia: 'N', alisson: 'A', familia: 'N&A' };

const TAMANHOS_AVATAR = { sm: 'h-6 w-6 text-[10px]', md: 'h-8 w-8 text-xs', lg: 'h-10 w-10 text-sm' };
export function Avatar({ pessoaId, tamanho = 'md' }) {
  const nome = NOMES_AVATAR[pessoaId] ?? NOMES_PESSOAS[pessoaId] ?? '?';
  const inicial = INICIAIS_AVATAR[pessoaId] ?? nome.charAt(0);

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[#1E1B18] font-extrabold text-[#1E1B18] ${TAMANHOS_AVATAR[tamanho]}`}
      style={{ backgroundColor: COR_PESSOA[pessoaId] ?? '#CBD5E1' }}
      title={nome}
      aria-label={nome}
    >
      {inicial}
    </span>
  );
}
