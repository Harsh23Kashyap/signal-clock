import json,statistics
from pathlib import Path

records=json.loads(Path('results/first/records.json').read_text());summary=json.loads(Path('results/first/summary.json').read_text())
assert summary['cases']==192 and summary['arm_runs']==960 and summary['primary_cases']==128
conditions=[]
for B in [1,8,32]:
    for topology in ['ring','path']:
        cohort=[r for r in records if r['B']==B and r['topology']==topology]
        assert len(cohort)==32
        arms=[]
        for k in range(5):
            subset=[r['arms'][k] for r in cohort]
            times=[r['agreement_time'] for r in subset if r['agreement_time'] is not None]
            arms.append({'arm':subset[0]['arm'],'cases':32,'mean_final_deviation':statistics.mean(r['final_deviation'] for r in subset),'target_failures':sum(r['target_failure'] for r in subset),'agreement_censored':32-len(times),'median_agreement_among_uncensored':statistics.median(times) if times else None,'mean_trajectory_error':statistics.mean(r['trajectory_mean_absolute_error'] for r in subset)})
        conditions.append({'B':B,'topology':topology,'arms':arms})
for group in summary['by_refresh_interval']:
    cohort=[r for r in records if r['B']==group['B']]
    assert group['cases']==len(cohort)==64
    for k,arm in enumerate(group['arms']):
        subset=[r['arms'][k] for r in cohort];times=[r['agreement_time'] for r in subset if r['agreement_time'] is not None]
        for key in ['final_deviation','trajectory_mean_absolute_error']:
            label='mean_final_deviation' if key=='final_deviation' else 'mean_trajectory_error'
            assert abs(arm[label]-statistics.mean(r[key] for r in subset))<1e-12
        assert arm['target_failures']==sum(r['target_failure'] for r in subset)
        assert arm['agreement_censored']==64-len(times)
        assert arm['median_agreement_among_uncensored']==(statistics.median(times) if times else None)
Path('results/condition-summary.json').write_text(json.dumps(conditions,indent=2)+'\n')
print('PASS: all secondary summary fields independently checked; prespecified B/topology summaries written without changing frozen first results.')
