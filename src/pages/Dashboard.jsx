import Container from "../components/ui/Container";
import StatTile from "../components/ui/StatTile";
import SalesChart from "../components/ui/SalesChart";
import Reveal from "../components/ui/Reveal";
import { monthlySales } from "../data/salesData";
import { formatCompactINR } from "../utils/formatCurrency";

export default function Dashboard() {
  const total = monthlySales.reduce((sum, d) => sum + d.value, 0);
  const average = total / monthlySales.length;
  const first = monthlySales[0].value;
  const last = monthlySales[monthlySales.length - 1].value;
  const growth = ((last - first) / first) * 100;

  return (
    <>
      <section className="py-10">
        <Container>
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-900">Sales dashboard</h1>
            <p className="text-sm text-slate-500">How medicine sales have trended over the year.</p>
          </div>
          <Reveal className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <StatTile label="Total sales (12 months)" value={formatCompactINR(total)} />
            <StatTile label="Average monthly sales" value={formatCompactINR(Math.round(average))} />
            <StatTile
              label="Growth, Jan to Dec"
              value={`${growth >= 0 ? "+" : ""}${growth.toFixed(1)}%`}
              delta={growth}
            />
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <SalesChart
              data={monthlySales}
              title="Medicine Sales Over Time"
              subtitle="Monthly sales, last 12 months"
            />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
