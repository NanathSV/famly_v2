import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { NOMES_PESSOAS } from '../utils/calculations';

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

const TONS_CHIP = {
  neutro: 'bg-[#F3EFE6] text-[#1E1B18]',
  ok: 'bg-[#BBF7D0] text-[#1E1B18]',
  alerta: 'bg-[#FDE68A] text-[#1E1B18]',
  perigo: 'bg-[#FECDD3] text-[#1E1B18]',
  marca: 'bg-[#DDD6FE] text-[#1E1B18]',
};
export function Chip({ tom = 'neutro', children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#1E1B18] px-2.5 py-0.5 text-xs font-bold shadow-[1.5px_1.5px_0_#1E1B18] ${TONS_CHIP[tom]} ${className}`}
    >
      {children}
    </span>
  );
}

const TONS_BARRA = {
  marca: 'bg-[#C4B5FD]',
  ok: 'bg-[#86EFAC]',
  atencao: 'bg-[#FCD34D]',
  estourado: 'bg-[#FDA4AF]',
  neutro: 'bg-[#CBD5E1]',
};
export const tomDoStatus = (status) => (status === 'sem_teto' ? 'neutro' : status);
export function ProgressBar({ fracao = 0, tom = 'marca', rotulo }) {
  const pct = Math.round(Math.min(1, Math.max(0, fracao)) * 100);
  return (
    <div
      className="h-3.5 w-full overflow-hidden rounded-md border-2 border-[#1E1B18] bg-[#FFFDF9] p-0.5"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-label={rotulo}
    >
      <div className={`retro-progress-fill h-full rounded-[2px] transition-all ${TONS_BARRA[tom]}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function SplitBar({ nathalia, alisson, altura = 'h-4' }) {
  return (
    <div
      className={`flex w-full overflow-hidden rounded-md border-2 border-[#1E1B18] bg-[#FFFDF9] ${altura}`}
      aria-hidden="true"
    >
      <div className="border-r border-[#1E1B18]" style={{ width: `${nathalia * 100}%`, backgroundColor: COR_PESSOA.nathalia }} />
      <div style={{ width: `${alisson * 100}%`, backgroundColor: COR_PESSOA.alisson }} />
    </div>
  );
}

const VARIANTES_BOTAO = {
  primario: 'bg-[#FCD34D] text-[#1E1B18] hover:bg-[#FBBF24]',
  secundario: 'bg-[#FFFDF9] text-[#1E1B18] hover:bg-[#F5EFE6]',
  suave: 'bg-[#DDD6FE] text-[#1E1B18] hover:bg-[#C4B5FD]',
  perigo: 'bg-[#FDA4AF] text-[#1E1B18] hover:bg-[#FB7185]',
  fantasma: 'border-transparent shadow-none text-[#1E1B18] hover:bg-[#F3EFE6] hover:border-[#1E1B18]',
};
const TAMANHOS_BOTAO = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2 text-sm', lg: 'px-5 py-3 text-base' };
export function Botao({ variante = 'primario', tamanho = 'md', className = '', type = 'button', ...props }) {
  const ehFantasma = variante === 'fantasma';
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#1E1B18] font-bold transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 ${
        ehFantasma ? '' : 'shadow-[3px_3px_0_#1E1B18]'
      } ${VARIANTES_BOTAO[variante]} ${TAMANHOS_BOTAO[tamanho]} ${className}`}
      {...props}
    />
  );
}

export const classeInput =
  'w-full rounded-lg border-2 border-[#1E1B18] bg-[#FFFDF9] px-3 py-2.5 text-[#1E1B18] shadow-[2px_2px_0_#1E1B18] placeholder:text-stone-400 focus:bg-[#FEFCE8] focus:outline-none';

export function Campo({ rotulo, erro, dica, children, htmlFor }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-extrabold text-[#1E1B18]">
        {rotulo}
      </label>
      {children}
      {dica && !erro && <p className="mt-1 text-xs text-stone-600">{dica}</p>}
      {erro && (
        <p className="mt-1 text-xs font-bold text-rose-700" role="alert">
          {erro}
        </p>
      )}
    </div>
  );
}

export function Segmented({ opcoes, valor, aoMudar, rotulo }) {
  return (
    <div
      role="radiogroup"
      aria-label={rotulo}
      className="flex rounded-lg border-2 border-[#1E1B18] bg-[#F3EFE6] p-1 shadow-[2px_2px_0_#1E1B18]"
    >
      {opcoes.map((opcao) => {
        const ativo = opcao.valor === valor;
        return (
          <button
            key={String(opcao.valor)}
            type="button"
            role="radio"
            aria-checked={ativo}
            onClick={() => aoMudar(opcao.valor)}
            className={`flex-1 rounded-md px-3 py-1.5 text-sm font-bold transition-all ${
              ativo
                ? 'border-[1.5px] border-[#1E1B18] bg-[#DDD6FE] text-[#1E1B18] shadow-[1.5px_1.5px_0_#1E1B18]'
                : 'text-stone-600 hover:text-[#1E1B18]'
            }`}
          >
            {opcao.rotulo}
          </button>
        );
      })}
    </div>
  );
}

export function SecaoTitulo({ titulo, linkPara, linkTexto = 'Ver tudo' }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-2">
      <h2 className="inline-flex items-center gap-1.5 font-mono text-sm font-extrabold uppercase tracking-wider text-[#1E1B18]">
        <span className="text-[#F59E0B]" aria-hidden="true">✦</span>
        {titulo}
      </h2>
      {linkPara && (
        <Link
          to={linkPara}
          className="rounded-md border-[1.5px] border-[#1E1B18] bg-[#FFFDF9] px-2.5 py-0.5 text-xs font-bold text-[#1E1B18] shadow-[2px_2px_0_#1E1B18] transition-transform hover:-translate-y-0.5 hover:bg-[#FDE68A]"
        >
          {linkTexto} →
        </Link>
      )}
    </div>
  );
}

export function EstadoVazio({ icone: Icone, titulo, texto, acao }) {
  return (
    <div className="flex flex-col items-center rounded-xl border-2 border-[#1E1B18] bg-[#FFFDF9] px-6 py-12 text-center shadow-[4px_4px_0_#1E1B18]">
      {Icone && (
        <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border-2 border-[#1E1B18]
