import React from 'react';
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe,it,expect,vi} from 'vitest';
import {percent,usd,validProbabilities,compactUsd,compactUsdRange,periodLabel,leadDays,highestDisplayedBuckets} from '../format';
import {validateSnapshot} from '../validate';
import Predictions from '@/app/crosscheck/predictions/Predictions';
vi.mock('server-only',()=>({}));
import {readPublishedPredictions} from '../read';
const source=()=>JSON.parse(readFileSync(path.resolve(process.cwd(),'../../earnings/publication/predictions.json'),'utf8'));
describe('publication copy',()=>{
 it('renders exactly eight real locks and four company groups',()=>{
  const snapshot=validateSnapshot(source());const html=renderToStaticMarkup(<Predictions state={{kind:'ready',snapshot}}/>);
  expect(html.match(/data-prediction-id=/g)).toHaveLength(8);expect(html).toContain('8 locked predictions');expect(html).toContain('4 companies');expect(html).toContain('Pending · results Dec 1, 2026');expect(html).toContain('Pending · results Dec 3, 2026');expect(html).toContain('never the live ledger');
  for(const r of snapshot.predictions){expect(html).toContain(r.evidence_sha256);expect(html).toContain(r.id);}
 });
 it('shows copied actuals and Brier after scoring without changing predictions',()=>{
  const raw=source();const p=raw.predictions[0];p.result={id:'score',status:'scored',outcome:'within',brier:'0.5',scored_at:'2026-12-04T00:00:00Z',supersedes_id:null,evidence_hash:'a'.repeat(64),actual:{value:p.guidance.low,unit:'USD',period_start:p.period_start,period_end:p.period_end,accession:'actual-acc',filed:'2026-12-03',source_url:'https://www.sec.gov/Archives/test-result'}};p.score_versions=1;
  const html=renderToStaticMarkup(<Predictions state={{kind:'ready',snapshot:validateSnapshot(raw)}}/>);
  expect(html).toContain('Reported revenue');expect(html).toContain('within the locked range');expect(html).toContain('Unscaled Brier');expect(html).toContain('0.5');expect(html).toContain('1 reviewed scores');
 });
 it('fails closed for invalid probabilities, duplicate ids and incomplete scores',()=>{
  let r=source();r.predictions[0].probabilities.above='0.4';expect(()=>validateSnapshot(r)).toThrow();
  r=source();r.predictions[1].id=r.predictions[0].id;expect(()=>validateSnapshot(r)).toThrow();
  r=source();r.predictions[0].result={status:'scored',outcome:'above',brier:null,actual:null};expect(()=>validateSnapshot(r)).toThrow();
 });
 it('renders missing and invalid copies without database fallback',()=>{
  for(const kind of ['missing','invalid'] as const){const html=renderToStaticMarkup(<Predictions state={{kind}}/>);expect(html).toContain('No live database fallback');expect(html).not.toContain('data-prediction-id');}
 });
 it('keeps financial arithmetic exact beyond JavaScript safe integers',()=>{
  expect(usd('9007199254740993123.000')).toBe('$9,007,199,254,740,993,123');expect(percent('0.454545454545454545454546')).toBe('45.5%');expect(percent('0.00005')).toBe('0%');expect(percent('0.00015')).toBe('0%');expect(validProbabilities({below:'0.1',within:'0.1',above:'0.8'})).toBe(true);
 });
 it('does not fall back to DATABASE_URL or a file when snapshot URL is missing',async()=>{
  vi.stubEnv('DATABASE_URL','not-a-database');vi.stubEnv('CROSSCHECK_PUBLISHED_DATABASE_URL','');const r=await readPublishedPredictions();expect(r.kind).toBe('missing');vi.unstubAllEnvs();
 });
 it('formats compact money, calendar dates and release-zone lead times',()=>{
  expect(compactUsd('813000000')).toBe('$813M');expect(compactUsd('817000000')).toBe('$817M');
  expect(compactUsd('11420000000')).toBe('$11.42B');expect(compactUsd('11500000000')).toBe('$11.50B');
  expect(compactUsd('309500000')).toBe('$309.5M');
  expect(periodLabel('2026-08-01','2026-10-31')).toBe('Aug 1 – Oct 31, 2026');
  expect(periodLabel('2025-11-01','2026-01-31')).toBe('Nov 1, 2025 – Jan 31, 2026');
  expect(leadDays('2026-11-17T10:56:43.445442Z','2026-12-01','America/New_York')).toBe(14);
  expect(leadDays('2026-11-17T01:00:00Z','2026-12-01','America/New_York')).toBe(15);
 });
 it('keeps both ends of a narrow guidance range distinct and faithful instead of rounding each side to the same billions bucket',()=>{
  expect(compactUsdRange('1523200000','1529200000')).toBe('$1,523.2M–$1,529.2M');
  expect(compactUsdRange('1400000000','1600000000')).toBe('$1.40B–$1.60B');
  expect(compactUsdRange('813000000','817000000')).toBe('$813.0M–$817.0M');
 });
 it('emphasizes displayed leaders and all displayed ties without changing rates',()=>{
  const p={below:'0.090909090909090909090909',within:'0.454545454545454545454545',above:'0.454545454545454545454546'};
  const original=JSON.stringify(p);expect(highestDisplayedBuckets(p)).toEqual(['within','above']);expect(JSON.stringify(p)).toBe(original);
  expect(highestDisplayedBuckets({below:'0',within:'0',above:'1'})).toEqual(['above']);
 });
 it('renders the requested question, compact ranges, lead times and two-sentence footer',()=>{
  const snapshot=validateSnapshot(source());const before=JSON.stringify(snapshot);
  const html=renderToStaticMarkup(<Predictions state={{kind:'ready',snapshot}}/>);
  expect(html).toContain('$813.0M');expect(html).toContain('$817.0M');expect(html).toContain('$11.42B');expect(html).toContain('$11.50B');
  expect(html).toContain('Aug 1 – Oct 31, 2026');expect(html).toContain('days before results');
  expect(html).toContain('Will each company');expect(html).toContain('management');expect(html).toContain('own guidance range?');
  expect(html).toContain('not calibrated forecasts. Scored with Brier score (0 best, 2 worst) after results are published.');
  expect(html).toContain('/crosscheck/predictions/methodology');expect(html.match(/data-leading-probability="true"/g)).toHaveLength(10);
  expect(html).not.toContain('`');expect(JSON.stringify(snapshot)).toBe(before);
 });

 it('renders the separate backtest and renamed methods without changing lock data',()=>{
  const backtest=JSON.parse(readFileSync(path.resolve(process.cwd(),'../../earnings/publication/backtest.json'),'utf8'));
  const html=renderToStaticMarkup(<Predictions state={{kind:'ready',snapshot:validateSnapshot(source())}} backtest={backtest}/>);
  expect(html).toContain('Raw history');expect(html).toContain('Smoothed');expect(html).toContain('BACKTEST');expect(html).toContain('532 scored quarters');expect(html).not.toContain('Every method keeps');expect(html).not.toContain('Laplace +1');
  expect(html).toContain('Walk-forward pooled base rate');expect(html).toContain('0.5017');expect(html).toContain('Company history (108)');expect(html).toContain('Pooled fallback (424)');
  expect(html).toContain('Below guidance: 4/532 (0.75%)');expect(html).toContain('0.29%');expect(html).toContain('1.92%');expect(html).toContain('not adjusted');expect(html).toContain('LULU');expect(html).toContain('2 / 7');expect(html).toContain('Business services (SIC 73)');expect(html).not.toContain('beat the base rate');
  expect(html).toContain('108 company-history predictions across 64 companies');expect(html).toContain('[-0.16700, 0.00402]');expect(html).toContain('includes zero');expect(html).toContain('10,000 resamples, seed 20261121');
 });

 it('keeps scoped classes and explicit separators in server-rendered content',()=>{
  const html=renderToStaticMarkup(<Predictions state={{kind:'ready',snapshot:validateSnapshot(source())}}/>);
  expect(html).toMatch(/class="[^"]+"[^>]*data-crosscheck-predictions="true"/);
  expect(html).toMatch(/<section class="[^"]+"[^>]*data-prediction-id=/);
  expect(html).toContain(' · </span>');expect(html).toContain('Locked management range:</span> <strong>');
 });

});

it('uses two-decimal display only when explicitly requested for rare-outcome statistics',()=>{
 expect(percent('0.007518796992481203',2)).toBe('0.75%');
 expect(percent('0.007518796992481203')).toBe('0.8%');
 expect(percent('1',2)).toBe('100%');
});


it('shows the actual result date and one-day lead without rewriting the locked announcement',()=>{
 const snapshot=validateSnapshot(source());const row=snapshot.predictions[0];
 snapshot.predictions=[row];snapshot.prediction_count=1;
 row.locked_at='2026-11-22T10:37:05.403708Z';row.announcement.release_date='2026-12-01';
 row.result={id:'score',status:'scored',outcome:'above',brier:'0',scored_at:'2026-12-12T23:00:00Z',supersedes_id:null,evidence_hash:'hash',publication_date:'2026-11-23',publication_timezone:'America/New_York',publication_date_precision:'day',lock_lead_days:1,release_note:'Released Nov 23, 2026, earlier than the originally announced Dec 1, 2026.',actual:{value:row.guidance.high,unit:'USD',period_start:row.period_start,period_end:row.period_end,accession:'actual',filed:'2026-11-23',source_url:'https://www.sec.gov/Archives/result'}};
 const original=JSON.stringify(snapshot);const html=renderToStaticMarkup(<Predictions state={{kind:'ready',snapshot}}/>);
 expect(html).toContain('Locked 1 day before results');expect(html).not.toContain('Locked 9 days before results');
 expect(html).toContain('Results published Nov 23, 2026');expect(html).toContain('earlier than the originally announced Dec 1, 2026');
 expect(JSON.stringify(snapshot)).toBe(original);
 row.result.publication_date=null;const missing=renderToStaticMarkup(<Predictions state={{kind:'ready',snapshot}}/>);
 expect(missing).toContain('Actual publication date unavailable');expect(missing).not.toContain('Locked 9 days before results');
});

it('renders the twelve scored seed rows with actual publication dates and one CRWD note',()=>{
 const sql=readFileSync(path.resolve(process.cwd(),'../../earnings/publication/published_snapshot_seed.sql'),'utf8');
 const match=sql.match(/(\$snapshot_[a-f0-9]+\$)([\s\S]*?)\1::jsonb/);expect(match).not.toBeNull();
 const snapshot=validateSnapshot(JSON.parse(match![2]));expect(snapshot.prediction_count).toBe(12);
 expect(snapshot.predictions.every(p=>p.result?.status==='scored')).toBe(true);
 const crwd=snapshot.predictions.filter(p=>p.company==='CRWD');expect(crwd).toHaveLength(2);
 for(const p of crwd){expect(p.announcement.release_date).toBe('2026-12-01');expect(p.result?.publication_date).toBe('2026-11-23');expect(p.result?.lock_lead_days).toBe(1);}
 const html=renderToStaticMarkup(<Predictions state={{kind:'ready',snapshot}}/>);
 expect(html).toContain('12 reviewed scores');expect(html).toContain('Locked 1 day before results');
 expect(html.match(/earlier than the originally announced/g)).toHaveLength(1);
 expect(html).toContain('Results published Dec 1, 2026');expect(html).toContain('Results published Dec 2, 2026');expect(html).toContain('Results published Dec 3, 2026');
 const tampered=structuredClone(snapshot);tampered.predictions.find(p=>p.company==='CRWD')!.result!.lock_lead_days=9;
 expect(()=>validateSnapshot(tampered)).toThrow('Invalid actual publication timing');
});
