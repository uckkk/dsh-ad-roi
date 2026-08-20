import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "广告ROI计算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "ad_roi",
    description: "广告ROI计算：按参数精确计算，返回详细结果。",
    parameters: {"ad_spend":{"type":"number","required":true,"description":"广告花费（元）"},"ad_revenue":{"type":"number","required":true,"description":"广告带来的成交额（元）"},"margin_pct":{"type":"number","description":"毛利率（%），默认40"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const spend = Number(a.ad_spend), revenue = Number(a.ad_revenue), margin = Number(a.margin_pct || 40) / 100;
  const roas = revenue / spend;
  const grossProfit = revenue * margin;
  const profit = grossProfit - spend;
  const breakEven = 1 / margin;
  return { output: { ad_spend: spend, ad_revenue: revenue, roas: r2(roas), gross_profit: r2(grossProfit), net_profit: r2(profit), break_even_roas: r2(breakEven), note: "ROAS=成交额/广告花费。盈亏平衡ROAS=1/毛利率；ROAS高于该值才不亏。" } };
})(args),
  }));
}

export { apply, inject, name };
