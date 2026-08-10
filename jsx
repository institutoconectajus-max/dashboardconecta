import { useState } from "react";

const gold = "#C9A84C";
const goldDim = "#8a6e2f";
const goldGlow = "rgba(201,168,76,0.10)";
const bg = "#0c0c0b";
const card = "#141413";
const card2 = "#1c1c1a";
const t1 = "#f0ede6";
const t2 = "#9e9b94";
const t3 = "#5a5855";
const green = "#2ea86b";
const red = "#c94f3a";
const amber = "#d4952a";
const blue = "#3475c8";
const purple = "#7052b8";
const border = "0.5px solid rgba(201,168,76,0.14)";
const border2 = "0.5px solid rgba(255,255,255,0.05)";

const Badge = ({ color, children }) => {
  const colors = {
    green: { bg: "rgba(46,168,107,.15)", color: "#52d691" },
    red: { bg: "rgba(201,79,58,.15)", color: "#e06a5a" },
    amber: { bg: "rgba(212,149,42,.15)", color: "#e6a842" },
    blue: { bg: "rgba(52,117,200,.15)", color: "#5fa0e8" },
    gray: { bg: "rgba(255,255,255,.07)", color: t3 },
    purple: { bg: "rgba(112,82,184,.15)", color: "#a080e0" },
    gold: { bg: goldGlow, color: gold },
  };
  const c = colors[color] || colors.gray;
  return (
    <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 20, fontSize: 10, fontWeight: 500, background: c.bg, color: c.color }}>
      {children}
    </span>
  );
};

const Alert = ({ type = "red", title, desc }) => {
  const types = {
    red: { bg: "rgba(201,79,58,.08)", border: `2px solid ${red}` },
    amber: { bg: "rgba(212,149,42,.08)", border: `2px solid ${amber}` },
    blue: { bg: "rgba(52,117,200,.08)", border: `2px solid ${blue}` },
    green: { bg: "rgba(46,168,107,.08)", border: `2px solid ${green}` },
  };
  const s = types[type];
  return (
    <div style={{ background: s.bg, borderLeft: s.border, borderRadius: "0 8px 8px 0", padding: "11px 14px", marginBottom: 8 }}>
      <div style={{ fontSize: 12, fontWeight: 500, color: t1, marginBottom: 3 }}>{title}</div>
      {desc && <div style={{ fontSize: 11, color: t3, lineHeight: 1.5 }}>{desc}</div>}
    </div>
  );
};

const Card = ({ title, children, style }) => (
  <div style={{ background: card, border, borderRadius: 10, padding: 18, marginBottom: 16, ...style }}>
    {title && <div style={{ fontFamily: "system-ui", fontSize: 10, fontWeight: 700, color: gold, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 14 }}>{title}</div>}
    {children}
  </div>
);

const StatRow = ({ label, val, valColor }) => (
  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: border2, fontSize: 12 }}>
    <span style={{ color: t3 }}>{label}</span>
    <span style={{ color: valColor || t1, fontWeight: 500 }}>{val}</span>
  </div>
);

const KPI = ({ label, val, note, valColor }) => (
  <div style={{ background: card, border, borderRadius: 10, padding: "18px 20px", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg,transparent,${goldDim},transparent)` }} />
    <div style={{ fontSize: 10, color: t3, textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 8 }}>{label}</div>
    <div style={{ fontSize: 26, fontWeight: 700, color: valColor || t1, lineHeight: 1, fontFamily: "system-ui" }}>{val}</div>
    {note && <div style={{ fontSize: 11, color: t3, marginTop: 6 }}>{note}</div>}
  </div>
);

const FlowStep = ({ num, title, desc, tool, last }) => (
  <div style={{ display: "flex", gap: 14, marginBottom: 16, position: "relative" }}>
    {!last && <div style={{ position: "absolute", left: 16, top: 34, width: "0.5px", height: "calc(100% - 10px)", background: "rgba(201,168,76,0.14)" }} />}
    <div style={{ width: 32, height: 32, minWidth: 32, borderRadius: "50%", background: goldGlow, border: `0.5px solid ${goldDim}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: gold }}>{num}</div>
    <div>
      <div style={{ fontSize: 13, fontWeight: 500, color: t1, marginBottom: 2 }}>{title}</div>
      <div style={{ fontSize: 11.5, color: t2, lineHeight: 1.5 }}>{desc}</div>
      {tool && <div style={{ fontSize: 10, color: t3, marginTop: 4 }}>→ {tool}</div>}
    </div>
  </div>
);

const Table = ({ headers, rows }) => (
  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
    <thead>
      <tr>{headers.map((h, i) => <th key={i} style={{ textAlign: "left", fontSize: 9, fontWeight: 700, color: t3, textTransform: "uppercase", letterSpacing: "1px", padding: "7px 10px", borderBottom: border }}>{h}</th>)}</tr>
    </thead>
    <tbody>
      {rows.map((row, i) => (
        <tr key={i} style={{ borderBottom: i < rows.length - 1 ? border2 : "none" }}>
          {row.map((cell, j) => <td key={j} style={{ padding: "9px 10px", color: t2, verticalAlign: "middle" }}>{cell}</td>)}
        </tr>
      ))}
    </tbody>
  </table>
);

const Bar = ({ label, val, pct, color }) => (
  <div style={{ marginBottom: 9 }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: t2, marginBottom: 4 }}>
      <span>{label}</span><span style={{ color: color || t2 }}>{val}</span>
    </div>
    <div style={{ height: 4, background: "rgba(255,255,255,.06)", borderRadius: 2, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: color || gold, borderRadius: 2 }} />
    </div>
  </div>
);

const ConsBar = ({ name, num, max }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 7, fontSize: 11 }}>
    <div style={{ minWidth: 150, color: t2 }}>{name}</div>
    <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,.06)", borderRadius: 2, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${(num / max) * 100}%`, background: gold, borderRadius: 2 }} />
    </div>
    <div style={{ minWidth: 24, textAlign: "right", color: t3 }}>{num}</div>
  </div>
);

const TaskItem = ({ text, resp }) => {
  const [done, setDone] = useState(false);
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "9px 0", borderBottom: border2 }}>
      <div onClick={() => setDone(!done)} style={{ width: 16, height: 16, minWidth: 16, borderRadius: 3, border: done ? `1px solid ${green}` : border, background: done ? green : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", marginTop: 1, transition: "all .15s" }}>
        {done && <span style={{ color: "#fff", fontSize: 10 }}>✓</span>}
      </div>
      <div style={{ flex: 1, fontSize: 12.5, color: done ? t3 : t2, textDecoration: done ? "line-through" : "none", lineHeight: 1.4 }}>{text}</div>
      <div style={{ fontSize: 10, color: t3, whiteSpace: "nowrap", paddingTop: 2 }}>{resp}</div>
    </div>
  );
};

const DecisionCard = ({ q, ctx }) => (
  <div style={{ background: card2, border: border2, borderRadius: 8, padding: "12px 14px", marginBottom: 10 }}>
    <div style={{ fontSize: 12.5, fontWeight: 500, color: t1, marginBottom: 4 }}>⚡ {q}</div>
    <div style={{ fontSize: 11, color: t3, lineHeight: 1.5 }}>{ctx}</div>
  </div>
);

const PersonCard = ({ initials, name, role, stats, tags }) => (
  <div style={{ background: card2, border: border2, borderRadius: 10, padding: 16, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg,transparent,${goldDim},transparent)`, opacity: .6 }} />
    <div style={{ width: 44, height: 44, borderRadius: "50%", background: goldGlow, border: `0.5px solid ${goldDim}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: gold, marginBottom: 12 }}>{initials}</div>
    <div style={{ fontSize: 14, fontWeight: 700, color: t1, marginBottom: 2 }}>{name}</div>
    <div style={{ fontSize: 11, color: t3, marginBottom: 10 }}>{role}</div>
    {stats.map((s, i) => <StatRow key={i} label={s.l} val={s.v} />)}
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 10 }}>
      {tags.map((t, i) => <Badge key={i} color={t.c}>{t.l}</Badge>)}
    </div>
  </div>
);

// ─── PAGES ───────────────────────────────────────────────────────────

function Overview() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        <KPI label="Faturamento médio" val="R$50k" note="por mês · últimos 12 meses" valColor={gold} />
        <KPI label="Margem de lucro" val="~45%" note="custos não crescem proporcionalmente" valColor={green} />
        <KPI label="Alunos ativos" val="224" note="35 vencidos · 259 na base total" />
        <KPI label="Receita histórica" val="R$678k" note="706 NFS-e emitidas" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <Card title="Alertas prioritários">
          <Alert type="red" title="Thiago = gargalo central de toda a operação" desc="Tecnologia, onboarding, suporte, mentoria, vídeos, site. Risco de burnout e escala travada." />
          <Alert type="amber" title="Documentos dos CONS só no computador do Thiago" desc="Lei seca, apostilas e informativos não estão no Drive. Risco real de perda de dados." />
          <Alert type="amber" title="60 de 257 alunos usaram os CONS (23%)" desc="Principal diferencial do produto — mas 3 em cada 4 alunos não utilizaram." />
          <Alert type="blue" title="Sem SLA de suporte e sem roteiro de vendas" desc="Processos informais que impedem delegação real ao Gabriel." />
        </Card>
        <Card title="Próximas ações confirmadas">
          {[
            ["Criar roteiro de vendas para delegar o comercial", "Thiago + Gabriel"],
            ["Contratar gestor de tráfego pago", "Gabriel"],
            ["Contratar comercial dedicado", "Gabriel"],
            ["Migrar apostilas para Google Drive", "Thiago"],
            ["Atualizar CONS e ARQs versão 2026.2", "Thiago"],
            ["Criar agente de IA para auxiliar o comercial", "Thiago"],
            ["Criar número WhatsApp com API para comercial", "Gabriel"],
            ["Receber respostas do formulário da Fernanda", "Fernanda"],
            ["Definir produto de topo de funil", "Não definido"],
          ].map(([t, r], i) => <TaskItem key={i} text={t} resp={r} />)}
        </Card>
      </div>
      <Card title="Decisões pendentes">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <DecisionCard q="Qual será o produto de topo de funil?" ctx="Prioridade antes de investir em tráfego pago. Em brainstorm — Claude dará sugestões." />
          <DecisionCard q="Migrar de plataforma (sair da Kiwify)?" ctx="Custo 10%/venda. Negociou Ombrelone mas não passou confiança. Claude dará sugestões." />
          <DecisionCard q="Continuar o CSA Premium OAB?" ctx="Produto cadastrado, nunca vendido. Decisão não tomada." />
          <DecisionCard q="O que Fernanda pode assumir operacionalmente?" ctx="Aguarda formulário respondido por ela. Um dos objetivos do mapeamento." />
        </div>
      </Card>
    </div>
  );
}

function Tasks() {
  const [q, setQ] = useState("");
  const tasks = [
    ["Criar roteiro de vendas", "Comercial", "Thiago + Gabriel", "amber", "Em andamento"],
    ["Atualizar CONS e ARQs 2026.2", "Produto / IA", "Thiago", "amber", "Em andamento"],
    ["Gamificação do painel de uso dos CONS", "Produto", "Thiago", "amber", "Em desenvolvimento"],
    ["Contratar gestor de tráfego", "Comercial", "Gabriel", "gray", "Não iniciado"],
    ["Contratar comercial dedicado", "Comercial", "Gabriel", "gray", "Não iniciado"],
    ["Definir produto de topo de funil", "Estratégia", "Não definido", "gray", "Pendente decisão"],
    ["Migrar apostilas para Google Drive", "Tecnologia", "Thiago", "gray", "Não iniciado"],
    ["Agente de IA para auxiliar o comercial", "Comercial / IA", "Thiago", "gray", "Não iniciado"],
    ["Número WhatsApp com API", "Comercial", "Gabriel", "gray", "Não iniciado"],
    ["Racionalizar processo de cronograma da Fernanda", "Operação", "Thiago + Fernanda", "gray", "Não iniciado"],
    ["Receber e incorporar respostas da Fernanda", "Mapeamento", "Thiago", "amber", "Aguardando Fernanda"],
    ["Lançar Discursiva genérico (TJ + MP)", "Produto", "Não definido", "gray", "Planejamento"],
    ["Lançar Prova Oral genérico", "Produto", "Não definido", "gray", "Planejamento"],
    ["Cronogramas em formato assinatura", "Produto", "Não definido", "gray", "Ideia"],
    ["Replicar painel de alunos para outros cursos", "Tecnologia", "Thiago", "gray", "Futuro"],
    ["Subir preço do Upgrade CSA", "Comercial", "Thiago", "green", "Pretendido em breve"],
  ];
  const filtered = tasks.filter(r => r.join(" ").toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Pesquisar tarefas..." style={{ background: card2, border, borderRadius: 8, padding: "9px 14px", color: t1, fontSize: 12.5, width: "100%", marginBottom: 16, outline: "none", fontFamily: "inherit" }} />
      <Card title="Todas as tarefas">
        <Table
          headers={["Tarefa", "Área", "Responsável", "Status"]}
          rows={filtered.map(r => [r[0], r[1], r[2], <Badge color={r[3]}>{r[4]}</Badge>])}
        />
      </Card>
    </div>
  );
}

function Decisions() {
  return (
    <div>
      <Card title="Decisões confirmadas">
        <Table
          headers={["Decisão", "Contexto", "Impacto"]}
          rows={[
            ["✓ Descontinuar cursos de Reta Final", "Mantendo apenas ENAM e Delegado PR", "Foco no Premium e esteira"],
            ["✓ Modelo lista de espera + vendas 1a1", "Substituiu lançamentos há ~2 meses", "Redução de custo e esforço"],
            ["✓ Gabriel como gestor de projetos", "Desde 1º ago/2026 · R$2.300 + bônus", "Thiago sai do comercial"],
            ["✓ Fernanda não faz mentoria", "Risco jurídico/ético — cargo de Promotora", "Mentoria fica com Thiago"],
            ["✓ CONS baratos não funcionam", "Robô Advogado — R$46 em 4 vendas", "Ticket alto obrigatório"],
            ["✓ Encerrar parceria com Yuri", "Após 2º lançamento CSA Premium médio", "Sem lançadores externos"],
            ["✓ Mentoria âncora em R$2.997", "Existe para ancorar preço do Premium", "Menos objeção de preço"],
            ["✓ Autenticação CONS por CPF via Supabase", "Integração GPT Actions + Supabase", "Controle de acesso automático"],
            ["✓ Onboarding via painel de alunos (Vercel)", "Substituiu planilhas Excel + Claude", "CONS liberados automaticamente"],
          ]}
        />
      </Card>
      <Card title="Questões em aberto">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <DecisionCard q="Produto de topo de funil — qual formato?" ctx="Ainda em brainstorm. Prioridade antes de investir em tráfego pago." />
          <DecisionCard q="Migração de plataforma" ctx="10%/venda na Kiwify é caro. Ombrelone não passou confiança." />
          <DecisionCard q="CSA Premium OAB — continuar?" ctx="Produto cadastrado, nunca vendido. Decisão não tomada." />
          <DecisionCard q="O que Fernanda pode assumir operacionalmente?" ctx="Aguarda formulário. Restrições do cargo limitam, mas há espaço." />
          <DecisionCard q="CONS de advocacia com ticket alto" ctx="Plano futuro após aprendizado. Sem prazo definido." />
          <DecisionCard q="Lançar Discursiva e Prova Oral genéricos" ctx="Formato planejado. Sem responsável ou prazo ainda." />
        </div>
      </Card>
    </div>
  );
}

function People() {
  return (
    <div>
      <Card title="Estrutura societária — Instituto ConectaJus LTDA">
        <StatRow label="CNPJ" val="57.925.403/0001-69" />
        <StatRow label="Participação" val="Thiago Simões 50% · Fernanda Soares 50%" />
        <StatRow label="Administrador no contrato" val="Apenas Thiago" />
        <StatRow label="Restrição Fernanda" val="Não pode administrar, assinar contratos, fazer pagamentos ou mentoria" />
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 16 }}>
        <PersonCard initials="TS" name="Thiago Simões" role="Procurador do Estado (PGE-PR) · Co-fundador"
          stats={[{ l: "CSA", v: "4–6h/dia · 6 dias/semana" }, { l: "PGE-PR", v: "1–2h/dia" }, { l: "Instagram", v: "@thiagosimoess · ~10k" }]}
          tags={[{ l: "Tecnologia", c: "blue" }, { l: "Produto", c: "blue" }, { l: "Mentoria", c: "blue" }, { l: "Conteúdo IA", c: "blue" }, { l: "Onboarding", c: "blue" }]} />
        <PersonCard initials="FS" name="Fernanda Soares" role="Promotora de Justiça (MPPR) · Co-fundadora"
          stats={[{ l: "Instagram", v: "@prof.fersoares · +30k" }, { l: "Atividade externa", v: "Palestras de IA pelo Brasil" }, { l: "Prompts banco", v: "~90% dos prompts" }]}
          tags={[{ l: "Aulas ao vivo", c: "green" }, { l: "Conteúdo", c: "green" }, { l: "Cronogramas", c: "green" }]} />
        <PersonCard initials="G" name="Gabriel da Silva Santos" role="Gestor de projetos · desde 1º ago/2026"
          stats={[{ l: "Remuneração fixa", v: "R$2.300/mês" }, { l: "Bônus", v: "20% acima de R$50k/mês" }]}
          tags={[{ l: "Comercial", c: "amber" }, { l: "Tráfego", c: "amber" }, { l: "Gestão", c: "amber" }]} />
      </div>
      <Card title="Parceiros e alunos notáveis">
        <Table
          headers={["Nome", "Papel", "Status"]}
          rows={[
            ["Alan", "Promotor MPPR · parceiro CSA na Prática (30% das vendas)", <Badge color="green">Ativo</Badge>],
            ["Alexander Bony", "Aluno CSA Premium + Mentoria Upgrade", <Badge color="green">Ativo</Badge>],
            ["Pedro Hembeck", "Aluno CSA Premium + Mentoria Upgrade", <Badge color="green">Ativo</Badge>],
            ["Yuri Ferreira Giovannetti", "Lançador set/2024–jun/2025 · R$35.652 recebidos", <Badge color="gray">Encerrado</Badge>],
            ["Digital Focus LTDA", "Lançador 2024 · R$7.709 recebidos", <Badge color="gray">Encerrado</Badge>],
          ]}
        />
      </Card>
    </div>
  );
}

function Products() {
  return (
    <div>
      <Card title="Produtos ativos">
        {[
          ["CSA Premium", <><Badge color="gold">Principal</Badge></>, "R$1.597", "~250 alunos"],
          ["Renovação CSA Premium", null, "R$987", "3 renovações"],
          ["Upgrade CSA — Mentoria com Thiago", <Badge color="purple">Exclusivo Premium</Badge>, "R$1.797", "~6–7 alunos"],
          ["Materinhas (CONS+ARQs matérias menores)", null, "—", "55 alunos"],
          ["CSA ENAM - Robôs", <Badge color="green">Inscrições abertas</Badge>, "R$697", "20 alunos"],
          ["Reta Final Delegado PR", <Badge color="amber">Inscrições abertas</Badge>, "—", "6 alunos"],
          ["CSA na Prática — Assessores", <Badge color="purple">Novo</Badge>, "R$297", "~33–34 alunos"],
          ["Mentoria âncora (nunca vendida — âncora de preço)", null, "R$2.997", "0 vendas"],
        ].map(([name, badge, price, alunos], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: i < 7 ? border2 : "none" }}>
            <div style={{ flex: 1, fontSize: 13, color: t1, fontWeight: 500 }}>{name} {badge}</div>
            <div style={{ fontSize: 12, color: gold, minWidth: 70, textAlign: "right" }}>{price}</div>
            <div style={{ fontSize: 11, color: t3, minWidth: 80, textAlign: "right" }}>{alunos}</div>
          </div>
        ))}
      </Card>
      <Card title="Em planejamento — esteira do Premium">
        {[
          ["Discursiva genérico (TJ + MP)", "—", "Planejado"],
          ["Prova Oral genérico", "—", "Planejado"],
          ["Cronogramas em formato assinatura", "< R$1.797", "Ideia"],
          ["Produto de topo de funil (barato)", "Baixo", "Em brainstorm"],
          ["CONS de advocacia (ticket alto)", "Alto", "Futuro"],
        ].map(([name, price, status], i, arr) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: i < arr.length - 1 ? border2 : "none" }}>
            <div style={{ flex: 1, fontSize: 13, color: t2 }}>{name}</div>
            <div style={{ fontSize: 12, color: gold, minWidth: 70, textAlign: "right" }}>{price}</div>
            <div style={{ fontSize: 11, color: t3, minWidth: 80, textAlign: "right" }}>{status}</div>
          </div>
        ))}
      </Card>
      <Card title="Descontinuados — lições aprendidas">
        <Table
          headers={["Produto", "Alunos", "Resultado", "Lição"]}
          rows={[
            ["Reta Final MPPR", "86", <Badge color="green">Lucro alto</Badge>, "Melhor reta final feita"],
            ["CSA VIP TJPR", "15", <Badge color="amber">Lucro pequeno</Badge>, "—"],
            ["Reta Final MPRJ", "17", <Badge color="red">Prejuízo</Badge>, "—"],
            ["Prova Oral MPPR", "18", <Badge color="green">14 aprovados</Badge>, "Excelente resultado prático"],
            ["Imersão CSA", "287", <Badge color="gray">Funil</Badge>, "Funcionou como evento de entrada"],
            ["CSA IA", "4", <Badge color="red">Não funcionou</Badge>, "Alunos querem CONS/ARQs prontos"],
            ["Robô Advogado PC", "4", <Badge color="red">R$46 em receita</Badge>, "CONS baratos não funcionam"],
            ["Bootcamp CSA", "3", <Badge color="red">Não funcionou</Badge>, "Aula gravada de lançamento não vende avulsa"],
          ]}
        />
      </Card>
    </div>
  );
}

function Financial() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        <KPI label="Faturamento médio/mês" val="R$50k" note="Últimos 12 meses" valColor={gold} />
        <KPI label="Margem de lucro" val="~45%" note="~R$22.500/mês líquido" valColor={green} />
        <KPI label="Receita Kiwify histórica" val="~R$442k" note="Todo o período" />
        <KPI label="NFS-e emitidas" val="R$678k" note="706 notas fiscais" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card title="Receita por produto (histórico Kiwify)">
          <Bar label="CSA Premium" val="R$249.977 · 56,5%" pct={56.5} color={gold} />
          <Bar label="Reta Final MPPR" val="R$61.209 · 13,8%" pct={13.8} color={blue} />
          <Bar label="Prova Oral MPPR" val="R$25.838 · 5,8%" pct={5.8} color={blue} />
          <Bar label="Materinhas" val="R$23.609 · 5,3%" pct={5.3} color={green} />
          <Bar label="Upgrade CSA" val="R$17.962 · 4,1%" pct={4.1} color={purple} />
          <Bar label="MPPR 2ª Fase" val="R$11.710 · 2,6%" pct={2.6} color={t3} />
          <Bar label="Reta Final MPRJ" val="R$11.376 · 2,6%" pct={2.6} color={t3} />
          <Bar label="Demais produtos" val="~R$52k · 9,3%" pct={9.3} color={t3} />
        </Card>
        <div>
          <Card title="Custos fixos mensais">
            <StatRow label="Gabriel (fixo)" val="R$2.300" />
            <StatRow label="Contabilizei" val="~R$350" />
            <StatRow label="Claude (Thiago + Fernanda)" val="~R$200" />
            <StatRow label="ChatGPT empresa" val="~R$100" />
            <StatRow label="Google Workspace" val="~R$100" />
            <StatRow label="Impostos" val="~10% de cada venda" />
            <StatRow label="Kiwify" val="10% de cada venda" />
            <StatRow label="Bônus Gabriel" val="20% do que exceder R$50k/mês" />
          </Card>
          <Card title="Co-produtores (histórico)">
            <StatRow label="Yuri Ferreira Giovannetti" val="R$35.652" />
            <StatRow label="Gabriel da Silva Santos" val="R$35.652" />
            <StatRow label="Digital Focus LTDA" val="R$7.709" />
          </Card>
        </div>
      </div>
    </div>
  );
}

function Flows() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <Card title="Onboarding — CSA Premium">
          <FlowStep num={1} title="Compra realizada" desc="Gabriel fecha 1a1 com lead da lista de espera. Thiago fecha casos esparsos diretos." tool="WhatsApp comercial" />
          <FlowStep num={2} title="Notificação de compra" desc="Thiago recebe notificação da Kiwify e acessa o painel de alunos." tool="Kiwify" />
          <FlowStep num={3} title="Cadastro no painel" desc="Thiago insere: nome, CPF, WhatsApp, Gmail, email Kiwify, turma, data. CONS liberados automaticamente ao salvar." tool="csa-dashboard-jade.vercel.app" />
          <FlowStep num={4} title="Verificar Gmail" desc="Se email da compra não for Gmail: Thiago (como 'secretaria') pede Gmail por email antes de prosseguir." tool="suporteconectajus@gmail.com" />
          <FlowStep num={5} title="Incluir nos ARQs" desc="Thiago adiciona o Gmail do aluno manualmente em cada caderno NotebookLM. (Processo manual — gargalo identificado.)" tool="NotebookLM" />
          <FlowStep num={6} title="Email de boas-vindas" desc="Thiago envia (como secretaria/ConectaJus): links ARQs + instrução CONS + mensagem de boas-vindas." tool="institutoconectajus@gmail.com" last />
        </Card>
        <Card title="Mentoria Upgrade — fluxo completo">
          <FlowStep num={1} title="Aluno acessa a página" desc="Botão 'fale com professor' → WhatsApp do Thiago. Exclusivo para alunos do Premium." />
          <FlowStep num={2} title="Thiago avalia" desc="Não recomenda para iniciantes no Premium. Se aprovado, gera link de pagamento como 'financeiro'." tool="Kiwify (link de pagamento)" />
          <FlowStep num={3} title="Google Forms + prova" desc="Formulário completo de rotina + prova recente (ou simulado enviado por Thiago)." tool="Google Forms" />
          <FlowStep num={4} title="Laudo técnico-pedagógico" desc="Thiago mapeia prova/simulado com Claude e elabora laudo individualizado." tool="Claude" />
          <FlowStep num={5} title="Sessão individual (~1h)" desc="Thiago apresenta o laudo e alinha o plano com o aluno." />
          <FlowStep num={6} title="Cronograma pela Fernanda" desc="Thiago envia resumo → Fernanda faz cronograma no CONS Mentor (~2–3h/aluno) → devolve → Thiago envia ao aluno." tool="CONS Mentor" />
          <FlowStep num={7} title="Suporte contínuo + nova sessão" desc="Dúvidas via WhatsApp com Thiago. Nova sessão no mês seguinte." last />
        </Card>
      </div>
      <Card title="Encontro ao vivo mensal — fluxo pós-evento">
        <div style={{ display: "flex", gap: 16 }}>
          {[
            { title: "Fernanda conduz o encontro", desc: "Domingo, ~2h, Google Meet. Fernanda faz o link e conduz. Convidados: aprovados, psicólogos, nutricionistas." },
            { title: "Segunda-feira: Thiago sobe a gravação", desc: "Sobe o encontro completo na Kiwify como 'encontro ao vivo'.", tool: "Kiwify" },
            { title: "Editar trecho do especialista", desc: "Quando há convidado: Thiago corta e sobe o trecho separado como item próprio." },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, display: "flex", gap: 12 }}>
              <div style={{ width: 28, height: 28, minWidth: 28, borderRadius: "50%", background: goldGlow, border: `0.5px solid ${goldDim}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: gold }}>{i + 1}</div>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 500, color: t1, marginBottom: 3 }}>{s.title}</div>
                <div style={{ fontSize: 11, color: t2, lineHeight: 1.5 }}>{s.desc}</div>
                {s.tool && <div style={{ fontSize: 10, color: t3, marginTop: 3 }}>→ {s.tool}</div>}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Tech() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card title="Stack operacional">
          <Table
            headers={["Sistema", "Uso", "Conta"]}
            rows={[
              ["Kiwify", "Plataforma de cursos e pagamentos (10%/venda)", "institutoconectajus@gmail"],
              ["Supabase", "Base de dados e autenticação CONS por CPF", "—"],
              ["Vercel", "Painel de controle de alunos", "—"],
              ["Hostinger", "Site + banco de prompts + painel uso CONS", "institutoconectajus@gmail"],
              ["NotebookLM", "ARQs — exige Gmail obrigatoriamente", "institutoconectajus@gmail"],
              ["ChatGPT (3 contas)", "CONS — Thiago, Fernanda, ConectaJus", "Separado por conta"],
              ["Notazz", "Emissão automática de NFS-e", "—"],
              ["Contabilizei", "Contabilidade mensal", "thiago-simpes@hotmail"],
              ["Banco Inter", "Conta bancária da empresa", "CNPJ (Pix)"],
              ["Google Drive", "Backup aulas, vídeos Fernanda, documentos", "Gmail"],
              ["OBS Studio", "Lives no YouTube (apenas Thiago)", "—"],
              ["Google Meet", "Encontros ao vivo mensais (Fernanda conduz)", "Gmail"],
            ]}
          />
        </Card>
        <div>
          <Card title="CONS — uso atual (ago/2026)">
            <ConsBar name="CONS Mentor *" num={34} max={34} />
            <ConsBar name="CONS Penal" num={28} max={34} />
            <ConsBar name="CONS Constitucional" num={21} max={34} />
            <ConsBar name="CONS Civil" num={19} max={34} />
            <ConsBar name="CONS Processo Penal" num={19} max={34} />
            <ConsBar name="CONS Processo Civil" num={18} max={34} />
            <ConsBar name="CONS Administrativo" num={10} max={34} />
            <ConsBar name="CONS Humanística" num={8} max={34} />
            <ConsBar name="Demais (6 CONS)" num={20} max={34} />
            <div style={{ fontSize: 10, color: t3, marginTop: 8 }}>* CONS Mentor inclui testes — dados não totalmente fidedignos</div>
          </Card>
          <Card title="Painel de alunos (ago/2026)">
            <StatRow label="Total na base" val="259" />
            <StatRow label="Ativos" val="224" valColor={green} />
            <StatRow label="Vencidos" val="35" valColor={red} />
            <StatRow label="Vencem em 7 dias" val="0" />
            <StatRow label="Com 9+ meses" val="209" />
            <StatRow label="Usaram os CONS" val="60 de 257 (23%)" />
          </Card>
        </div>
      </div>
    </div>
  );
}

function Channels() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 16 }}>
        {[
          { handle: "@prof.fersoares", stats: [["Seguidores", "+30.000", green], ["Engajamento", "Alto", green], ["Conteúdo", "Técnicas + IA", null], ["Papel", "Principal captação", null]] },
          { handle: "@thiagosimoess", stats: [["Seguidores", "~10.000", null], ["Engajamento", "Médio", amber], ["Conteúdo", "Notícias + PC + IA", null], ["Papel", "Captação secundária", null]] },
          { handle: "@concursoscsa", stats: [["Seguidores", "~300", null], ["Estratégia", "Sem estratégia", red], ["Conteúdo", "Thiago + Fernanda", null], ["Papel", "Em construção", null]] },
        ].map((p, i) => (
          <div key={i} style={{ background: card, border, borderRadius: 10, padding: 18 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: gold, textTransform: "uppercase", letterSpacing: "1px", marginBottom: 14 }}>{p.handle}</div>
            {p.stats.map(([l, v, c], j) => <StatRow key={j} label={l} val={v} valColor={c} />)}
          </div>
        ))}
      </div>
      <Card title="YouTube CSA">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 14 }}>
          <KPI label="Visualizações" val="67.078" />
          <KPI label="Horas assistidas" val="4.318h" />
          <KPI label="Inscritos ganhos" val="1.676" />
          <KPI label="CTR médio" val="3,73%" />
        </div>
        <StatRow label="Impressões totais" val="588.336" />
        <StatRow label="Duração média" val="4m59s (crescendo)" />
        <StatRow label="Frequência" val="Semanal" />
        <StatRow label="Produção" val="Thiago ~80% (grava/edita/publica) · Fernanda grava apenas" />
        <StatRow label="Maior alcance" val="NotebookLM na Advocacia — 43.704 impressões" />
      </Card>
      <Card title="Base de leads — status">
        <Table
          headers={["Canal", "Tamanho", "Status"]}
          rows={[
            ['"CSA para Todos" (WhatsApp)', "~600–700 pessoas", <Badge color="amber">Subutilizado</Badge>],
            ["Grupos antigos de lançamento", "Muitos grupos", <Badge color="red">Subutilizados</Badge>],
            ["Base de emails capturada", "Grande base", <Badge color="red">Subutilizada</Badge>],
            ["Tráfego pago", "—", <Badge color="gray">Inativo</Badge>],
          ]}
        />
      </Card>
    </div>
  );
}

function Gaps() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: t3, textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 10 }}>Pessoas e sobrecarga</div>
          <Alert type="red" title="Thiago é o único ponto de falha da operação" desc="Tecnologia, onboarding, suporte, mentoria, vídeos, site, gestão de produto. Se Thiago para, a operação para." />
          <Alert type="amber" title="Fernanda subutilizada operacionalmente" desc="Restrições do cargo limitam, mas o que ela pode assumir ainda não foi mapeado. Aguarda formulário." />
          <Alert type="amber" title="Cronograma da mentoria leva 2–3h por aluno" desc="Custo alto de tempo da Fernanda. Se a mentoria escalar, esse gargalo se amplifica." />
          <Alert type="blue" title="Gabriel sem roteiro de vendas formal" desc="Comercial ainda não pode ser delegado formalmente. Em construção." />
        </div>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: t3, textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 10 }}>Tecnologia e dados</div>
          <Alert type="red" title="Documentos só no computador local do Thiago" desc="Lei seca, apostilas dos Cadernos Sistematizados e informativos não estão no Drive. Risco real de perda." />
          <Alert type="amber" title="60/257 alunos usaram os CONS (23%)" desc="O produto de IA é o diferencial central do CSA, mas 3 em cada 4 alunos não o usaram." />
          <Alert type="amber" title="Sem comunicação ativa com alunos" desc="Banco de prompts com média de 10–15 acessos/dia. Sem campanhas, lembretes ou nutrição." />
          <Alert type="blue" title="Sem controle formal de aprovações" desc="Alunos informam espontaneamente. Sem funil de depoimento ou prova social estruturada." />
          <Alert type="blue" title="Inclusão nos ARQs ainda é 100% manual" desc="Thiago adiciona o Gmail do aluno manualmente em cada caderno NotebookLM." />
        </div>
      </div>
    </div>
  );
}

function Opps() {
  return (
    <div>
      <div style={{ display: "flex", gap: 18, fontSize: 10, color: t3, marginBottom: 16 }}>
        <span><span style={{ width: 7, height: 7, borderRadius: "50%", background: green, display: "inline-block", marginRight: 4 }} />Confirmada por Thiago</span>
        <span><span style={{ width: 7, height: 7, borderRadius: "50%", background: blue, display: "inline-block", marginRight: 4 }} />Sugestão do Claude</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: t3, textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 10 }}>Receita e produtos</div>
          <Alert type="green" title="Esteira do Premium já comprovada" desc="Materinhas com 20% de conversão da base. Cada produto novo na esteira gera receita sem custo de aquisição." />
          <Alert type="green" title="Mentoria Upgrade com demanda orgânica" desc="1 mês, 6–7 alunos, feedback muito positivo. Thiago pretende subir o preço em breve." />
          <Alert type="green" title="Subir preço do Upgrade" desc="Planejado. Feedback positivo sustenta o aumento." />
          <Alert type="blue" title="Reativar base de emails e grupos WhatsApp" desc="Centenas de leads qualificados sem custo de aquisição. Uma sequência de nutrição pode gerar vendas imediatas sem investir em tráfego." />
        </div>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: t3, textTransform: "uppercase", letterSpacing: ".8px", marginBottom: 10 }}>Tecnologia e automação</div>
          <Alert type="green" title="Migrar apostilas para Drive → atualização automática ARQs" desc="NotebookLM atualiza automaticamente quando o arquivo no Drive muda. Elimina parte do trabalho semestral." />
          <Alert type="green" title="Agente de IA para auxiliar o comercial" desc="Roteiro de vendas + IA pode escalar fechamento sem Thiago no loop." />
          <Alert type="blue" title="Automatizar inclusão nos ARQs" desc="Hoje 100% manual. Uma integração com a API do Drive ou webhook da Kiwify poderia automatizar o onboarding dos ARQs." />
          <Alert type="blue" title="Comunicação ativa para reengajar alunos nos CONS" desc="23% de uso. Um email/WhatsApp com dicas de uso poderia dobrar o engajamento." />
          <Alert type="blue" title="Gamificação como diferencial de retenção" desc="Painel de uso já está pronto. Ranking + premiação aumenta engajamento e justifica renovação." />
        </div>
      </div>
    </div>
  );
}

function Audit() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <Card title="O que foi analisado">
          <StatRow label="Fonte principal" val="Conversa de mapeamento com Thiago" />
          <StatRow label="Arquivos processados" val="Planilha receita Kiwify, YouTube analytics, prints painel alunos, painel CONS" />
          <StatRow label="Período coberto" val="Histórico completo até ago/2026" />
          <StatRow label="Última atualização" val="Agosto/2026" />
        </Card>
        <Card title="Lacunas identificadas">
          <Alert type="amber" title="Perspectiva da Fernanda" desc="Formulário enviado — aguardando respostas." />
          <Alert type="blue" title="Lista completa de ARQs" desc="Quantidade exata de cadernos por matéria não mapeada." />
          <Alert type="blue" title="Funcionamento técnico da lista de espera" desc="Como captura leads — formulário, landing page, etc." />
          <Alert type="blue" title="Histórico consolidado de aprovações" desc="Controle informal. Sem dado consolidado além dos 14 aprovados no MPPR Prova Oral." />
        </Card>
      </div>
      <Card title="Legenda de confiabilidade dos dados">
        <StatRow label="✓ Confirmado" val="Declarado explicitamente por Thiago nesta conversa" />
        <StatRow label="⚡ Pendente" val="Mencionado mas aguarda confirmação ou detalhe" />
        <StatRow label="★ Sugestão Claude" val="Inferência ou recomendação da IA — não confirmada por Thiago" />
      </Card>
    </div>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────

const NAV = [
  { section: "Visão geral", items: [
    { id: "overview", label: "Dashboard" },
    { id: "tasks", label: "Tarefas" },
    { id: "decisions", label: "Decisões" },
  ]},
  { section: "Empresa", items: [
    { id: "people", label: "Pessoas" },
    { id: "products", label: "Produtos" },
    { id: "financial", label: "Financeiro" },
  ]},
  { section: "Operação", items: [
    { id: "flows", label: "Fluxos" },
    { id: "tech", label: "Tecnologia" },
    { id: "channels", label: "Canais" },
  ]},
  { section: "Inteligência", items: [
    { id: "gaps", label: "Gargalos" },
    { id: "opps", label: "Oportunidades" },
    { id: "audit", label: "Auditoria" },
  ]},
];

const PAGES = { overview: Overview, tasks: Tasks, decisions: Decisions, people: People, products: Products, financial: Financial, flows: Flows, tech: Tech, channels: Channels, gaps: Gaps, opps: Opps, audit: Audit };

const PAGE_TITLES = {
  overview: ["Dashboard Executivo", "Instituto ConectaJus LTDA · CSA — Construindo Sua Aprovação · Agosto 2026"],
  tasks: ["Central de tarefas", "Ações confirmadas, responsáveis e status"],
  decisions: ["Decisões e pendências", "Registro de decisões tomadas e questões em aberto"],
  people: ["Pessoas e estrutura", "Equipe ativa, sociedade e parceiros"],
  products: ["Produtos e cursos", "Portfólio completo — ativos, planejados e descontinuados"],
  financial: ["Financeiro", "Dados históricos e estrutura de custos"],
  flows: ["Fluxos operacionais", "Processos documentados com responsáveis e ferramentas"],
  tech: ["Tecnologia e sistemas", "Stack completa, CONS, ARQs e painéis"],
  channels: ["Canais de captação", "Instagram, YouTube e base de leads"],
  gaps: ["Gargalos e riscos", "Problemas identificados nesta fase do mapeamento"],
  opps: ["Oportunidades", "Confirmadas por Thiago e sugestões do Claude"],
  audit: ["Auditoria das fontes", "Cobertura do mapeamento — fase 1 concluída"],
};

export default function App() {
  const [active, setActive] = useState("overview");
  const Page = PAGES[active];
  const [title, subtitle] = PAGE_TITLES[active];

  return (
    <div style={{ display: "flex", height: "100vh", background: bg, color: t1, fontFamily: "system-ui, sans-serif", fontSize: 14, lineHeight: 1.5, overflow: "hidden" }}>
      {/* NAV */}
      <nav style={{ width: 200, minWidth: 200, background: card, borderRight: border, display: "flex", flexDirection: "column", overflowY: "auto" }}>
        <div style={{ padding: "22px 18px 18px", borderBottom: border }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: gold, letterSpacing: 2, lineHeight: 1 }}>CSA</div>
          <div style={{ fontSize: 10, color: t3, letterSpacing: ".8px", marginTop: 4, textTransform: "uppercase" }}>Instituto ConectaJus</div>
        </div>
        {NAV.map(group => (
          <div key={group.section}>
            <div style={{ padding: "14px 0 2px 18px", fontSize: 9, fontWeight: 700, color: t3, textTransform: "uppercase", letterSpacing: "1.2px" }}>{group.section}</div>
            {group.items.map(item => (
              <div key={item.id} onClick={() => setActive(item.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 18px", cursor: "pointer", color: active === item.id ? gold : t3, fontSize: 12.5, borderLeft: active === item.id ? `2px solid ${gold}` : "2px solid transparent", background: active === item.id ? goldGlow : "transparent", transition: "all .15s" }}>
                {item.label}
              </div>
            ))}
          </div>
        ))}
      </nav>

      {/* MAIN */}
      <main style={{ flex: 1, overflowY: "auto", padding: "28px 32px" }}>
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: t1, marginBottom: 4 }}>{title}</div>
          <div style={{ fontSize: 12, color: t3 }}>{subtitle}</div>
        </div>
        <Page />
      </main>
    </div>
  );
}
