// System-HealthCheck-Engine.ts
// Beast System 3.0 — System Health Check Engine

export class SystemHealthCheckEngine {
  constructor(engines, dependencyGraph, bindingHub) {
    this.engines = engines;
    this.dependencyGraph = dependencyGraph;
    this.bindingHub = bindingHub;
  }

  // Run all health checks and produce unified score
  async runHealthCheck() {
    const results = {
      dependencies: this.checkDependencies(),
      engines: await this.checkEngines(),
      bindings: await this.checkBindings(),
      trauma: await this.checkTraumaRisk(),
      constitution: await this.checkConstitutionalIntegrity(),
      municipal: await this.checkMunicipalStability(),
      global: await this.checkGlobalSignals()
    };

    return {
      results,
      score: this.computeHealthScore(results)
    };
  }

  // ---- Dependency Validation ----
  checkDependencies() {
    return this.dependencyGraph.validateDependencies();
  }

  // ---- Engine Integrity ----
  async checkEngines() {
    const status = {};
    for (const [name, engine] of Object.entries(this.engines)) {
      status[name] = await engine.selfTest();
    }
    return status;
  }

  // ---- Binding Coherence ----
  async checkBindings() {
    const sampleId = "healthcheck:identity";
    const sampleRes = "healthcheck:resolution";

    try {
      await this.bindingHub.routeTrauma(sampleId);
      await this.bindingHub.routeResolutionDecay(sampleRes);
      return "ok";
    } catch (e) {
      return `binding error: ${e.message}`;
    }
  }

  // ---- Trauma Risk ----
  async checkTraumaRisk() {
    const signals = await this.engines.civic.getSystemTraumaSignals();
    return signals.reduce((a, b) => a + b, 0);
  }

  // ---- Constitutional Integrity ----
  async checkConstitutionalIntegrity() {
    return await this.engines.constitutional.runIntegrityScan();
  }

  // ---- Municipal Stability ----
  async checkMunicipalStability() {
    return await this.engines.municipal.getMunicipalStabilityScore();
  }

  // ---- Global Governance Signals ----
  async checkGlobalSignals() {
    return await this.engines.global.getGlobalStabilityScore();
  }

  // ---- Unified Health Score ----
  computeHealthScore(results) {
    let score = 100;

    if (results.dependencies.length > 0) score -= 20;
    if (results.bindings !== "ok") score -= 15;
    if (results.trauma > 50) score -= 25;
    if (!results.constitution) score -= 20;
    if (results.municipal < 50) score -= 10;
    if (results.global < 50) score -= 10;

    return Math.max(score, 0);
  }
}
