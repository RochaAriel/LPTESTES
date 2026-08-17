import {
  ArrowRight,
  ChartLineUp,
  ClipboardText,
  Eye,
  FileText,
  FirstAidKit,
  MagnifyingGlass,
  Plant,
  ShieldCheck,
  Truck,
  UsersThree,
} from "@phosphor-icons/react";

const highlights = [
  { icon: Eye, label: "Previsibilidade" },
  { icon: ShieldCheck, label: "Segurança" },
  { icon: ChartLineUp, label: "Eficiência" },
  { icon: ClipboardText, label: "Rastreabilidade" },
];

const steps = [
  { icon: ClipboardText, label: "Planejamento" },
  { icon: MagnifyingGlass, label: "Cotação e compra" },
  { icon: Truck, label: "Envio e chegada" },
  { icon: FirstAidKit, label: "Uso e controle" },
  { icon: FileText, label: "Relatório final" },
];

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Marilia Balieiro — início">
      <span className="brand-icon"><Eye aria-hidden="true" /></span>
      <span>
        <strong>Marilia Balieiro</strong>
        <small>Instrumentação Oftalmológica</small>
      </span>
    </a>
  );
}

export function App() {
  return (
    <main className="landing" id="inicio">
      <img
        className="background-photo"
        src="/assets/hero-instrumentos.png"
        alt="Profissional organizando instrumentais oftalmológicos esterilizados"
      />
      <div className="background-wash" aria-hidden="true" />
      <Plant className="leaf-decoration leaf-left" aria-hidden="true" />
      <Plant className="leaf-decoration leaf-center" aria-hidden="true" />

      <div className="page-shell">
        <header><Brand /></header>

        <section className="hero-copy" aria-labelledby="page-title">
          <h1 id="page-title">Visão Operacional<br />para <em>mutirões oftalmológicos</em></h1>
          <h2>Planejamento, organização e controle de<br />materiais do início ao relatório final.</h2>
          <p>Mais previsibilidade, segurança e eficiência para operações<br />de catarata, pterígio e outros procedimentos oftalmológicos.</p>
        </section>

        <section className="highlights" aria-label="Diferenciais do serviço">
          {highlights.map(({ icon: Icon, label }) => (
            <article key={label}>
              <span><Icon aria-hidden="true" /></span>
              <h3>{label}</h3>
              <i aria-hidden="true" />
            </article>
          ))}
        </section>

        <section className="process" aria-labelledby="process-title">
          <h2 id="process-title">Nosso processo em 5 etapas</h2>
          <div className="process-grid">
            {steps.map(({ icon: Icon, label }, index) => (
              <article key={label}>
                <b>{index + 1}</b>
                <Icon aria-hidden="true" />
                <h3>{index + 1}. {label}</h3>
                {index < steps.length - 1 && <ArrowRight className="process-arrow" aria-hidden="true" />}
              </article>
            ))}
          </div>
        </section>

        <aside className="audience" aria-label="Público indicado">
          <div className="audience-people" aria-hidden="true"><UsersThree /></div>
          <p>Para médicos, clínicas,<br />empresas contratadas e<br />secretarias de saúde.</p>
          <i aria-hidden="true" />
        </aside>

        <section className="slogan" aria-label="Mensagem principal">
          <Eye aria-hidden="true" />
          <p>Menos improviso. Mais controle. <strong>Mais resultado.</strong></p>
          <Plant aria-hidden="true" />
        </section>
      </div>
    </main>
  );
}
