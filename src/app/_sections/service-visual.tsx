import { CreditCard, Gauge, MousePointerClick, PackageCheck, Search, ShoppingBag, TrendingUp, Zap } from 'lucide-react';

type ServiceVisualKind = 'layout' | 'launch' | 'automation' | 'speed' | 'ads';

interface ServiceVisualProps {
  kind: ServiceVisualKind;
}

/** Ilustração em código (sem imagens) para cada serviço. */
export const ServiceVisual = ({ kind }: ServiceVisualProps) => (
  <div aria-hidden="true" className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] bg-void ring-1 ring-line">
    <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_80%_10%,rgb(222_16_79/0.22),transparent_60%)]" />
    {VISUALS[kind]}
  </div>
);

interface BrowserFrameProps {
  children: React.ReactNode;
}

const BrowserFrame = ({ children }: BrowserFrameProps) => (
  <div className="absolute inset-6 overflow-hidden rounded-2xl bg-cloud text-ink shadow-2xl md:inset-8">
    <div className="flex items-center gap-1.5 border-b border-line-dark bg-paper px-4 py-3">
      <span className="size-2.5 rounded-full bg-[#ff5f57]" />
      <span className="size-2.5 rounded-full bg-[#febc2e]" />
      <span className="size-2.5 rounded-full bg-[#28c840]" />
      <span className="ms-3 h-5 flex-1 rounded-full bg-cloud" />
    </div>
    {children}
  </div>
);

const LayoutVisual = (
  <BrowserFrame>
    <div className="grid gap-3 p-4">
      <div className="flex h-24 items-end rounded-xl bg-gradient-to-br from-ink to-graphite p-3">
        <span className="rounded-full bg-brand px-2.5 py-1 text-[10px] font-semibold text-paper">Nova coleção</span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {['bg-[#d7c7b5]', 'bg-[#2b2b30]', 'bg-[#e8dccf]', 'bg-[#9c8370]'].map((tone) => (
          <div key={tone} className="rounded-lg bg-paper p-1.5">
            <div className={`mb-1.5 h-14 rounded-md ${tone}`} />
            <div className="mb-1 h-1.5 w-3/4 rounded bg-ink/70" />
            <div className="h-1.5 w-1/2 rounded bg-brand" />
          </div>
        ))}
      </div>
    </div>
    <MousePointerClick className="absolute end-[22%] bottom-[18%] size-7 fill-paper text-ink" />
  </BrowserFrame>
);

const LaunchVisual = (
  <div className="absolute inset-0 grid place-items-center p-8">
    <div className="w-full max-w-[340px] rounded-2xl bg-surface-2 p-5 ring-1 ring-line">
      <p className="mb-4 text-sm font-semibold">Checklist de lançamento</p>
      {['Produtos e categorias', 'Pagamentos e Pix', 'Frete configurado', 'SEO e domínio', 'Loja no ar'].map((item, index) => (
        <div key={item} className="flex items-center gap-3 border-t border-line py-2.5 text-sm">
          <span className={index < 4 ? 'grid size-5 place-items-center rounded-full bg-brand text-[10px] font-bold' : 'grid size-5 place-items-center rounded-full ring-2 ring-brand'}>
            {index < 4 ? '✓' : ''}
          </span>
          <span className={index < 4 ? 'text-paper' : 'text-mist'}>{item}</span>
          <span className="ms-auto text-xs text-dust">dia {[2, 5, 7, 11, 15][index]}</span>
        </div>
      ))}
    </div>
  </div>
);

const AutomationVisual = (
  <div className="absolute inset-0 flex items-center justify-center gap-3 p-6">
    {[
      { icon: ShoppingBag, label: 'Loja' },
      { icon: Zap, label: 'MundiOps' },
      { icon: PackageCheck, label: 'Estoque' },
    ].map((node, index) => (
      <div key={node.label} className="flex items-center gap-3">
        <div className={index === 1 ? 'grid size-24 place-items-center rounded-3xl bg-brand shadow-[0_0_60px_-6px_rgb(222_16_79/0.8)]' : 'grid size-20 place-items-center rounded-3xl bg-surface-2 ring-1 ring-line'}>
          <span className="grid justify-items-center gap-1 text-xs font-semibold">
            <node.icon className="size-6" />
            {node.label}
          </span>
        </div>
        {index < 2 ? <span className="h-px w-6 bg-gradient-to-r from-brand to-paper/30 md:w-10" /> : null}
      </div>
    ))}
  </div>
);

const SpeedVisual = (
  <div className="absolute inset-0 grid place-items-center p-8">
    <div className="relative grid size-52 place-items-center rounded-full bg-[conic-gradient(var(--color-brand)_0_96%,rgb(255_255_255/0.08)_96%_100%)]">
      <div className="grid size-44 place-items-center rounded-full bg-void text-center">
        <span>
          <Gauge className="mx-auto mb-1 size-6 text-brand" />
          <strong className="block font-display text-6xl font-extrabold">96</strong>
          <span className="text-xs text-mist">Performance</span>
        </span>
      </div>
    </div>
    <span className="absolute start-8 bottom-8 flex items-center gap-2 rounded-full bg-surface-2 px-4 py-2 text-sm ring-1 ring-line">
      <Search className="size-4 text-brand" />
      1ª página no Google
    </span>
  </div>
);

const BAR_HEIGHTS = ['h-14', 'h-20', 'h-[68px]', 'h-26', 'h-30', 'h-[148px]', 'h-44'] as const;

const AdsVisual = (
  <div className="absolute inset-0 flex flex-col justify-end gap-4 p-8">
    <div className="flex items-end gap-2.5">
      {BAR_HEIGHTS.map((height) => (
        <span key={height} className={`flex-1 rounded-t-lg bg-gradient-to-t from-brand-deep to-brand ${height}`} />
      ))}
    </div>
    <div className="flex flex-wrap gap-2">
      <span className="flex items-center gap-2 rounded-full bg-surface-2 px-4 py-2 text-sm ring-1 ring-line">
        <TrendingUp className="size-4 text-success" />
        Vendas crescendo
      </span>
      <span className="flex items-center gap-2 rounded-full bg-surface-2 px-4 py-2 text-sm ring-1 ring-line">
        <CreditCard className="size-4 text-brand" />
        Novo pedido pago
      </span>
    </div>
  </div>
);

const VISUALS: Record<ServiceVisualKind, React.ReactNode> = {
  layout: LayoutVisual,
  launch: LaunchVisual,
  automation: AutomationVisual,
  speed: SpeedVisual,
  ads: AdsVisual,
};
