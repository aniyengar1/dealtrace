import Link from 'next/link';
import {Card} from '@/components/ui/Card';
import {HeroMedia} from '@/app/HeroMedia';
import type {PublishedPrediction,SnapshotState,BacktestSummary} from '@/lib/crosscheck/predictions/types';
import {compactUsd,compactUsdRange,percent,scoreLabel,brierLabel,meanBrierLabel,periodLabel,dateLabel,leadDays,highestDisplayedBuckets} from '@/lib/crosscheck/predictions/format';
import styles from './predictions.module.css';
const names:Record<string,string>={'quarter-frequency-v1':'Raw history','quarter-frequency-laplace-v1':'Smoothed'};
function release(date:string){return new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));}
function locked(date:string){return new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'America/Los_Angeles',timeZoneName:'short'}).format(new Date(date));}
function publication(row:PublishedPrediction){return row.result?.status==='scored'?row.result.publication_date:null;}
function leadLabel(row:PublishedPrediction){
 const date=row.result?.status==='scored'?publication(row):row.announcement.release_date;
 if(!date)return 'Actual publication date unavailable';
 const zone=row.result?.publication_timezone??row.announcement.timezone;
 const days=leadDays(row.locked_at,date,zone);
 return `Locked ${days} ${days===1?'day':'days'} before results`;
}
function Method({row}:{row:PublishedPrediction}){
 const scored=row.result?.status==='scored';const highest=highestDisplayedBuckets(row.probabilities);
 return <section className={styles.method} aria-label={`${row.company} ${names[row.method]} prediction`} data-prediction-id={row.id}>
  <div className={styles.methodHeading}><div><strong title={row.method==='quarter-frequency-v1'?'Observed outcome frequencies from eligible history; no smoothing.':'Adds one observation to each outcome before computing base rates.'}>{names[row.method]} <span aria-label="Method explanation">ⓘ</span></strong><p className={styles.muted}>{row.sample_size} historical quarters</p></div><span className={styles.badge}>{scored?`Scored · ${row.result?.outcome}`:row.result?.status==='blocked'?'Comparison blocked':`Pending · results ${release(row.announcement.release_date)}`}</span></div>
  <dl className={styles.probabilities}>{(['below','within','above'] as const).map(label=><div key={label} className={highest.includes(label)?styles.leading:undefined} data-leading-probability={highest.includes(label)?'true':undefined} title={highest.includes(label)?'Highest probability at displayed precision (ties included)':undefined}><dt>{label}</dt><dd>{percent(row.probabilities[label])}</dd></div>)}</dl>
  <p className={styles.muted}>Locked <time dateTime={row.locked_at}>{locked(row.locked_at)}</time></p>
  {scored&&row.result?.actual&&<div className={styles.outcome}><p><strong>Reported revenue {compactUsd(row.result.actual.value)}</strong> · {row.result.outcome} the locked range</p><p>Unscaled Brier <code>{brierLabel(row.result.brier!)}</code> · <a href={row.result.actual.source_url}>Reported result</a></p><p>Results published {publication(row)?release(publication(row)!):'date unavailable'}</p><p className={styles.muted}>Filed {dateLabel(row.result.actual.filed)} · accession {row.result.actual.accession} · score version {row.score_versions}</p></div>}
  <details className={styles.evidence}><summary>Evidence and immutable record</summary><p>Method version <code>{row.method}</code></p><p>Prediction <code>{row.id}</code></p><p>Exact lock timestamp (UTC) <code>{row.locked_at}</code></p><p>Evidence SHA-256 <code className={styles.hash}>{row.evidence_sha256}</code></p><p className={styles.muted}>{row.evidence_hash_version}. Computed for this publication from the immutable locked evidence; not an external lock-time notarization.</p><p><a href={row.guidance.source_url}>Locked management guidance</a> · filed {dateLabel(row.guidance.filed)}, accession {row.guidance.accession}</p><blockquote>{row.guidance.quote}</blockquote><p>Guidance version <code>{row.guidance.id}</code> · {row.guidance.basis} · {row.guidance.unit}</p><p><a href={row.announcement.source_url}>Results-date announcement</a> · {row.announcement.timezone}</p><p className={styles.muted}>Announcement body SHA-256 <code className={styles.hash}>{row.announcement.source_sha256}</code></p></details>
 </section>;
}
function Backtest({data}:{data:BacktestSummary}){
 const below=data.summary.below_guidance;
 const methods=[['quarter-frequency-v1','Raw history'],['quarter-frequency-laplace-v1','Smoothed'],['walk-forward-pooled-base-rate','Walk-forward pooled base rate'],['uniform','Uniform'],['always-above','Always above']];
 return <Card className={styles.backtest}><p className={styles.eyebrow}>BACKTEST · retrospective reconstruction</p><h2>Base rates against a pooled benchmark</h2>
  <p>{data.summary.n} scored quarters across {data.company_count} companies. Lower unscaled Brier is better. Every method is compared on the same targets.</p>
  <table><thead><tr><th>Method</th><th>All ({data.summary.n})</th><th>Company history ({data.by_history_mode.company.n})</th><th>Pooled fallback ({data.by_history_mode.pooled.n})</th></tr></thead><tbody>{methods.map(([id,label])=><tr key={id}><td>{label}</td><td>{scoreLabel(data.summary.mean_brier[id])}</td><td>{scoreLabel(data.by_history_mode.company.mean_brier[id])}</td><td>{scoreLabel(data.by_history_mode.pooled.mean_brier[id])}</td></tr>)}</tbody></table>
  <p>The pooled benchmark uses all eligible outcomes publicly available before each simulated prediction, with no company-specific switch or smoothing. The subgroup columns follow the frozen methods’ history selection. Differences are descriptive; statistical significance and generalization have not been established.</p>
  <p>{data.company_cluster_bootstrap_sentence}</p>
  <p><strong>Below guidance: {below.below}/{below.n} ({percent(below.rate,2)}).</strong> Nominal 95% Wilson interval: {percent(below.interval.low,2)}–{percent(below.interval.high,2)}. This independent-trial interval is not adjusted for repeated company quarters or shared economic conditions.</p>
  <details><summary>Below-guidance counts by company and industry group</summary><p>Misses are concentrated in {Object.values(data.below_company_counts).filter(c=>c.below>0).length} companies. Zero observed misses is not zero risk.</p><table><thead><tr><th>Company</th><th>Below / scored quarters</th></tr></thead><tbody>{Object.entries(data.below_company_counts).map(([company,s])=><tr key={company}><td>{company}</td><td>{s.below} / {s.n}</td></tr>)}</tbody></table><table><thead><tr><th>SEC SIC industry group</th><th>Below / scored quarters</th><th>Rate</th></tr></thead><tbody>{Object.entries(data.below_by_sector).map(([sector,s])=><tr key={sector}><td>{sector}</td><td>{s.below} / {s.n}</td><td>{percent(s.rate,2)}</td></tr>)}</tbody></table><p>Contemporary two-digit SEC SIC groups, not GICS sectors or historical classifications. Used only for description.</p></details>
  <p className={styles.muted}>{data.summary.pooled_predictions} cases use pooled history; {data.summary.own_history_predictions} use company history. Today-curated, small, selected samples of guidance-givers; not a prospective track record or proof of calibration.</p><p><Link href="/crosscheck/predictions/methodology#backtest">Backtest method and limitations</Link></p>
 </Card>;
}
const outcomeVerb:Record<string,string>={above:'beat guidance',below:'missed guidance',within:'landed within guidance'};
function CohortSummary({predictions}:{predictions:PublishedPrediction[]}){
 const scored=predictions.filter((p):p is PublishedPrediction&{result:NonNullable<PublishedPrediction['result']>}=>p.result?.status==='scored'&&p.result.brier!=null);
 if(!scored.length)return null;
 const companyOutcome=new Map<string,string>();
 for(const p of scored)if(p.result.outcome&&!companyOutcome.has(p.company))companyOutcome.set(p.company,p.result.outcome);
 const companyCount=companyOutcome.size;
 const outcomeCounts=new Map<string,number>();
 for(const o of companyOutcome.values())outcomeCounts.set(o,(outcomeCounts.get(o)??0)+1);
 const unanimous=outcomeCounts.size===1?[...outcomeCounts.keys()][0]:null;
 const methodOrder=['quarter-frequency-v1','quarter-frequency-laplace-v1'];
 const meanSentence=methodOrder.filter(m=>scored.some(p=>p.method===m)).map(m=>`${names[m]} ${meanBrierLabel(scored.filter(p=>p.method===m).map(p=>p.result.brier!))}`).join(', ');
 const outcomeText=unanimous?`All ${companyCount} ${companyCount===1?'company':'companies'} ${outcomeVerb[unanimous]??`scored ${unanimous}`}.`:`${companyCount} ${companyCount===1?'company':'companies'} scored; outcomes varied (${[...outcomeCounts.entries()].map(([o,n])=>`${n} ${o}`).join(', ')}).`;
 const skillSentence=unanimous?`An always-${unanimous} rule would have scored 0 on this cohort, so these results do not establish predictive skill.`:'These results do not establish predictive skill.';
 return <p className={styles.muted} data-cohort-summary="true">{outcomeText} Mean Brier: {meanSentence}. {skillSentence}</p>;
}
export default function Predictions({state,backtest=null}:{state:SnapshotState;backtest?:BacktestSummary|null}){
 if(state.kind!=='ready')return <div className={styles.page} data-crosscheck-predictions="true"><p className={styles.eyebrow}>DealTrace / Crosscheck</p><h1>Live predictions</h1><p role="status">{state.kind==='missing'?'No published snapshot is available.':'The published snapshot could not be verified.'}</p><p className={styles.muted}>No live database fallback is used. Refresh the reviewed publication copy.</p></div>;
 const s=state.snapshot;const groups=new Map<string,PublishedPrediction[]>();for(const p of s.predictions){const key=p.company+'|'+p.period_start+'|'+p.period_end;groups.set(key,[...(groups.get(key)??[]),p]);}
 const scored=s.predictions.filter(r=>r.result?.status==='scored').length;
 return <div className={styles.page} data-crosscheck-predictions="true"><HeroMedia/><header className={styles.header}><p className={styles.eyebrow}>DealTrace / Crosscheck</p><h1>Targets locked.<br/><span>{scored===s.prediction_count&&scored>0?'Results reviewed.':scored>0?'Results under review.':'Results to come.'}</span></h1><p className={styles.question}>{"Will each company's reported revenue land below, within, or above management's own guidance range?"}</p><p>Quarterly revenue probabilities recorded before results publication.</p><div className={styles.stats} data-prediction-stats="true"><span>{s.prediction_count} locked predictions</span><span className={styles.statSeparator} aria-hidden="true">{" · "}</span><span>{groups.size} companies</span><span className={styles.statSeparator} aria-hidden="true">{" · "}</span><span>{scored} reviewed scores</span></div><p className={styles.muted}>Publication copy as of <time dateTime={s.copied_at}>{locked(s.copied_at)}</time>. This page reads a separate snapshot, never the live ledger.</p></header>
  <CohortSummary predictions={s.predictions}/>
  {!s.predictions.length&&<p role="status">No locked predictions are present in this publication copy.</p>}
  <div className={styles.companies}>{[...groups.entries()].map(([key,rows])=>{const p=rows[0];return <Card className={styles.company} key={key}><div className={styles.companyHeading}><div><p className={styles.eyebrow}>{p.company} · {p.quarter}</p><h2>{p.name}</h2><p className={styles.muted}>{periodLabel(p.period_start,p.period_end)} · consolidated reported revenue</p><p className={styles.leadTime} title={`Calendar days in ${p.result?.publication_timezone??p.announcement.timezone}; no publication clock time inferred`}>{leadLabel(p)}</p>{p.result?.release_note&&<p>{p.result.release_note}</p>}</div><div className={styles.target} data-guidance-range="true"><span>Locked management range:</span>{" "}<strong>{compactUsdRange(p.guidance.low,p.guidance.high)}</strong></div></div><div className={styles.methods}>{rows.map(row=><Method key={row.id} row={row}/>)}</div></Card>;})}</div>
  {backtest&&<Backtest data={backtest}/>}
  <footer className={styles.footer}><p>These are base rates from each company&apos;s own history, not calibrated forecasts. Scored with Brier score (0 best, 2 worst) after results are published.</p><p><Link href="/crosscheck/predictions/methodology">Methodology</Link></p><details><summary>Publication integrity</summary><p>Ledger-copy SHA-256 <code className={styles.hash}>{s.ledger_sha256}</code></p></details></footer>
 </div>;
}
