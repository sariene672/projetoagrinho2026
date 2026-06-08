
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>AERO_TERRA — Simulador de Fazenda Futurista</title>
  <meta name="description" content="Conheça o AERO_TERRA: um conceito de simulador de fazenda futurista com drones autônomos, biomas verticais e otimização genética em tempo real." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500;700&family=Inter:wght@400;600&display=swap" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <!-- NAV -->
  <nav class="nav">
    <div class="brand">
      <div class="logo"><div class="logo-inner"></div></div>
      <span class="brand-name">AERO_TERRA</span>
    </div>
    <div class="nav-links">
      <a href="#sobre">Sobre</a>
      <a href="#tecnologia">Tecnologia</a>
      <a href="#acesso">Acesso Alpha</a>
    </div>
    <button class="btn-outline">Iniciar Link</button>
  </nav>

  <!-- HERO -->
  <header class="hero">
    <div class="hero-content">
      <div class="badge">Status do Sistema: Ótimo</div>
      <h1 class="hero-title">CULTIVE O <br /><span class="accent">FUTURO.</span></h1>
      <p class="hero-text">
        Transcenda a agricultura tradicional. Gerencie biomas verticais de alto rendimento com
        drones neurais e otimização de DNA em tempo real, no simulador mais ambicioso do gênero.
      </p>
      <div class="hero-actions">
        <a href="#acesso" class="btn-primary">Começar a Colheita</a>
        <a href="#tecnologia" class="btn-ghost">Ver Esquemas</a>
      </div>
    </div>
    <div class="hero-bg" aria-hidden="true"></div>
  </header>

  <!-- SOBRE -->
  <section id="sobre" class="section">
    <div class="grid-12">
      <div class="col-4"><span class="section-tag">// 01 Sobre o Simulador</span></div>
      <div class="col-8">
        <h2 class="section-title">Uma simulação do que <span class="accent">a agricultura</span> pode se tornar.</h2>
        <p class="section-text">
          AERO_TERRA é um simulador conceitual que projeta a agricultura para o ano de 2088.
          Você assume o papel de arquiteto de biomas, gerenciando torres verticais climatizadas,
          enxames de drones polinizadores e laboratórios de engenharia genética.
        </p>
        <p class="section-text">
          Cada decisão impacta um ecossistema fechado: água, luz, atmosfera e DNA são variáveis
          que você ajusta em tempo real, observando consequências através de telemetria neural.
        </p>
      </div>
    </div>
  </section>

  <!-- TECNOLOGIA -->
  <section id="tecnologia" class="section section-dark">
    <div class="container">
      <span class="section-tag">// 02 Tecnologia Central</span>
      <h2 class="section-title">Três sistemas. Um ecossistema.</h2>
      <div class="features">
        <article class="feature">
          <div class="feature-bar"></div>
          <h3>IA de Rendimento Neural</h3>
          <p>Preveja o comportamento das culturas antes da semente ser plantada. Simulamos 1.000 ciclos por segundo.</p>
        </article>
        <article class="feature">
          <div class="feature-bar"></div>
          <h3>Hidro-Pods Xenon</h3>
          <p>Sistemas de irrigação em ciclo fechado que recuperam 99,8% da umidade em qualquer clima.</p>
        </article>
        <article class="feature">
          <div class="feature-bar"></div>
          <h3>Colheitadeiras Swarm</h3>
          <p>Frota de micro-drones para colheita cirúrgica. Zero compactação do solo. Eficiência infinita.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- STATS -->
  <section class="section">
    <div class="stats">
      <div class="stat"><div class="stat-value">2088</div><div class="stat-label">Ano da simulação</div></div>
      <div class="stat"><div class="stat-value">1.000+</div><div class="stat-label">Espécies editáveis</div></div>
      <div class="stat"><div class="stat-value">99,8%</div><div class="stat-label">Recuperação de água</div></div>
      <div class="stat"><div class="stat-value">∞</div><div class="stat-label">Configurações de bioma</div></div>
    </div>
  </section>

  <!-- ACESSO -->
  <section id="acesso" class="section cta">
    <span class="section-tag">// 03 Acesso Alpha</span>
    <h2 class="cta-title">Pronto para Sincronizar?</h2>
    <p class="cta-text">Junte-se à primeira onda de pioneiros. Os testes alpha começam no Q4 de 2088.</p>
    <form id="access-form" class="cta-form">
      <input type="email" id="pilot-email" placeholder="DIGITE PILOT_ID@COORDS.NET" required />
      <button type="submit">Solicitar Acesso à Simulação →</button>
      <p id="form-msg" class="form-msg"></p>
    </form>
  </section>

  <!-- FOOTER -->
  <footer class="footer">
    <div>&copy; 2088 AERO_TERRA SYSTEMS. TODOS OS DIREITOS RESERVADOS.</div>
    <div class="footer-links">
      <a href="#">Privacy.OS</a>
      <a href="#">Legal.Log</a>
      <a href="#">Terminal.Access</a>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>

