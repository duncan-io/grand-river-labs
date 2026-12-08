import { funnelRevenue, funnelStages, sourceCompare } from "./content";

const funnelMax = funnelStages[0].value;

/* Lead to revenue for the sample month: each stage's bar is scaled to real leads,
   then the month ends in the revenue those leads became. */
export function RevenueFunnel() {
  return (
    <div className="lead-funnel reveal">
      <figure className="lead-funnel__chart">
        <figcaption className="lead-gap__title">
          Lead to revenue, October · sample data
        </figcaption>
        <ol className="lead-funnel__stages">
          {funnelStages.map((stage) => (
            <li className="lead-funnel__stage" key={stage.label}>
              <span className="lead-funnel__label">{stage.label}</span>
              <span className="lead-funnel__track">
                <span
                  className="lead-funnel__bar"
                  style={{ width: `${(stage.value / funnelMax) * 100}%` }}
                  aria-hidden="true"
                />
              </span>
              <span className="lead-funnel__value">{stage.display}</span>
              <span className="lead-funnel__note">{stage.note}</span>
            </li>
          ))}
          <li className="lead-funnel__stage lead-funnel__stage--revenue">
            <span className="lead-funnel__label">Revenue</span>
            <span className="lead-funnel__revenue">{funnelRevenue.display}</span>
            <span className="lead-funnel__note">{funnelRevenue.note}</span>
          </li>
        </ol>
        <p className="lead-funnel__thread">
          Every row carries the source the lead came in with. That&apos;s what
          lets revenue be credited back to the channel and vendor that earned it.
        </p>
      </figure>

      <div className="lead-funnel__compare">
        <p className="lead-funnel__compare-title">
          Same cost per lead. Very different return.
        </p>
        <table className="lead-funnel__table">
          <thead>
            <tr>
              <th scope="col">
                <span className="visually-hidden">Measure</span>
              </th>
              {sourceCompare.map((row) => (
                <th scope="col" key={row.source}>
                  {row.source}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Spend</th>
              {sourceCompare.map((row) => (
                <td key={row.source}>{row.spend}</td>
              ))}
            </tr>
            <tr className="lead-funnel__row--muted">
              <th scope="row">Cost per lead</th>
              {sourceCompare.map((row) => (
                <td key={row.source}>{row.cpl}</td>
              ))}
            </tr>
            <tr>
              <th scope="row">Leads → booked → sold</th>
              {sourceCompare.map((row) => (
                <td key={row.source}>
                  {row.leads} → {row.booked} → {row.sold}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row">Revenue</th>
              {sourceCompare.map((row) => (
                <td key={row.source}>{row.revenue}</td>
              ))}
            </tr>
            <tr className="lead-funnel__row--key">
              <th scope="row">Return on spend</th>
              {sourceCompare.map((row) => (
                <td key={row.source}>{row.roas}</td>
              ))}
            </tr>
          </tbody>
        </table>
        <p className="lead-funnel__compare-note">
          Judged on cost per lead, they look the same. Judged on revenue, Local
          Services Ads earned about twice as much per dollar.
        </p>
      </div>
    </div>
  );
}
