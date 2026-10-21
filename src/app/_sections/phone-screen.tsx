import { Check } from 'lucide-react';

interface PhoneScreenProps {
  step: number;
}

/** Telas de uma loja fictícia, desenhadas em código, usadas no celular da jornada. */
export const PhoneScreen = ({ step }: PhoneScreenProps) => (
  <div className="flex size-full shrink-0 origin-top-left flex-col gap-2.5 bg-[#f6f4f1] px-4 pt-12 pb-4 text-[12px] leading-snug text-ink max-lg:h-[213%] max-lg:w-[213%] max-lg:scale-[0.47] sm:max-lg:h-[160%] sm:max-lg:w-[160%] sm:max-lg:scale-[0.625]">
    {SCREENS[step] ?? SCREENS[0]}
  </div>
);

interface TopBarProps {
  title: string;
  badge: string;
}

const TopBar = ({ title, badge }: TopBarProps) => (
  <div className="flex items-center justify-between text-[13px] font-bold tracking-[0.06em]">
    {title}
    <span className="rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-semibold tracking-normal text-paper">{badge}</span>
  </div>
);

const CTA = 'mt-auto rounded-xl bg-brand py-3 text-center text-[13px] font-bold text-paper';

const PRODUCTS = [
  { name: 'Camisa Areia', price: 'R$ 189,90', tone: 'bg-[#c9b8a6]' },
  { name: 'Calça Noite', price: 'R$ 229,90', tone: 'bg-[#2b2b30]' },
  { name: 'Vestido Brisa', price: 'R$ 259,90', tone: 'bg-[#e3d5c8]' },
  { name: 'Bata Duna', price: 'R$ 169,90', tone: 'bg-[#8d7765]' },
] as const;

const SCREENS = [
  <>
    <TopBar title="MARÉ ATELIER" badge="Sacola 0" />
    <div className="flex h-36 flex-col justify-end gap-1 rounded-2xl bg-gradient-to-br from-[#2b2b30] to-ink p-3.5 text-paper">
      <span className="self-start rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-semibold">Coleção verão</span>
      <b className="text-[17px] leading-tight">Linho leve para dias longos</b>
    </div>
    <div className="grid grid-cols-2 gap-2">
      {PRODUCTS.map((product) => (
        <div key={product.name} className="rounded-xl bg-paper p-1.5">
          <div className={`mb-1.5 h-20 rounded-lg ${product.tone}`} />
          <b className="block text-[11px]">{product.name}</b>
          <span className="text-[#666]">{product.price}</span>
        </div>
      ))}
    </div>
  </>,
  <>
    <TopBar title="MARÉ ATELIER" badge="Sacola 0" />
    <div className="h-52 rounded-2xl bg-gradient-to-br from-[#d7c7b5] to-[#a08670]" />
    <b className="text-[16px]">Vestido Brisa em linho</b>
    <div>
      <b className="text-[18px]">R$ 259,90</b>
      <span className="block text-[11px] text-[#555]">R$ 246,90 no Pix ou 3x sem juros</span>
    </div>
    <div className="flex gap-1.5">
      {['P', 'M', 'G', 'GG'].map((size) => (
        <span key={size} className={size === 'M' ? 'flex-1 rounded-lg bg-ink py-1.5 text-center font-semibold text-paper' : 'flex-1 rounded-lg py-1.5 text-center font-semibold ring-1 ring-[#ccc]'}>
          {size}
        </span>
      ))}
    </div>
    <span className="text-[11px] font-semibold text-[#137a3d]">Frete grátis para Salvador, chega em 2 dias</span>
    <div className={CTA}>Adicionar à sacola</div>
  </>,
  <>
    <TopBar title="SUA SACOLA" badge="2 itens" />
    {PRODUCTS.slice(1, 3).map((product) => (
      <div key={product.name} className="flex items-center gap-2.5 rounded-xl bg-paper p-2">
        <span className={`size-12 shrink-0 rounded-lg ${product.tone}`} />
        <b className="flex-1">{product.name}</b>
        <b>{product.price}</b>
      </div>
    ))}
    <div className="flex justify-between rounded-xl bg-paper p-2">
      <span>Cupom BEMVINDA</span>
      <b className="text-[#137a3d]">−R$ 48,98</b>
    </div>
    <div className="grid gap-1.5 px-0.5">
      <span className="flex justify-between border-b border-dashed border-[#ddd] pb-1.5">Subtotal <span>R$ 489,80</span></span>
      <span className="flex justify-between border-b border-dashed border-[#ddd] pb-1.5">Frete <span className="text-[#137a3d]">Grátis</span></span>
      <b className="flex justify-between text-[14px]">Total <span>R$ 440,82</span></b>
    </div>
    <div className={CTA}>Finalizar compra</div>
  </>,
  <>
    <TopBar title="PAGAMENTO" badge="Seguro" />
    <div className="rounded-xl bg-paper p-2.5">
      <b>Entrega</b>
      <span className="block text-[11px] text-[#555]">Rua das Laranjeiras, 40, Salvador</span>
    </div>
    {[
      { label: 'Pix', note: 'Aprovação na hora', isSelected: true },
      { label: 'Cartão de crédito', note: 'até 3x', isSelected: false },
      { label: 'Boleto', note: '1 dia útil', isSelected: false },
    ].map((method) => (
      <div key={method.label} className={method.isSelected ? 'flex items-center justify-between rounded-xl bg-paper p-2.5 ring-2 ring-brand' : 'flex items-center justify-between rounded-xl bg-paper p-2.5 ring-1 ring-[#ddd]'}>
        <b>{method.label}</b>
        <span className={method.isSelected ? 'rounded-full bg-[#e9f8ef] px-2 py-0.5 text-[10px] font-semibold text-[#137a3d]' : 'text-[11px] text-[#666]'}>{method.note}</span>
      </div>
    ))}
    <b className="flex justify-between px-0.5 text-[14px]">Total <span>R$ 418,78</span></b>
    <div className={CTA}>Pagar com Pix</div>
  </>,
  <>
    <TopBar title="MARÉ ATELIER" badge="Pedido" />
    <div className="my-auto grid justify-items-center gap-2.5 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-brand text-paper">
        <Check className="size-8" strokeWidth={3} />
      </span>
      <b className="text-[17px]">Pedido #1042 confirmado</b>
      <span className="text-[#555]">Enviamos os detalhes para o seu WhatsApp</span>
      <div className="grid w-full gap-1.5 rounded-xl bg-paper p-2.5 text-start">
        {['Pagamento aprovado', 'Nota fiscal emitida', 'Estoque atualizado', 'Saiu para entrega'].map((status, index) => (
          <span key={status} className="flex items-center gap-2">
            <span className={index < 3 ? 'size-2 rounded-full bg-brand' : 'size-2 rounded-full bg-[#ccc]'} />
            {status}
          </span>
        ))}
      </div>
    </div>
  </>,
];
