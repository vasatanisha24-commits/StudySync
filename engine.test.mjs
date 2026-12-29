import test from 'node:test';import assert from 'node:assert/strict';import {schedule,nextReview} from './engine.mjs';const date=new Date(2026,11,14,9);const prefs={days:3,hours:1,session:25,weekends:true};test('capacity, deadline and remaining work',()=>{let r=schedule([{id:'a',title:'A',minutes:100,deadline:'2026-12-14',difficulty:5}],prefs,date);assert.equal(r.sessions.reduce((s,x)=>s+x.minutes,0),60);assert.equal(r.remaining[0].minutes,40);assert.ok(r.sessions.every(x=>x.minutes<=25))});test('completed tasks excluded',()=>assert.equal(schedule([{id:'a',status:'done',minutes:50}],prefs,date).sessions.length,0));test('weekend exclusion',()=>assert.equal(schedule([{id:'a',minutes:60}],{...prefs,days:1,weekends:false},new Date(2026,11,19)).sessions.length,0));test('spaced repetition',()=>{assert.equal(nextReview({interval:4},true,date).interval,8);assert.equal(nextReview({interval:4},false,date).interval,1)});

test('empty task list produces no sessions', () => {
    const result = schedule([], prefs, date);
    assert.deepEqual(result.sessions, []);
    assert.deepEqual(result.remaining, []);
});

test('zero-minute tasks are ignored', () => {
    const result = schedule([
        {id: 'a', title: 'Empty task', minutes: 0}
    ], prefs, date);

    assert.equal(result.sessions.length, 0);
    assert.equal(result.remaining.length, 0);
});

test('expired tasks remain unscheduled', () => {
    const result = schedule([
        {
            id: 'a',
            title: 'Expired task',
            minutes: 45,
            deadline: '2026-12-13'
        }
    ], prefs, date);

    assert.equal(result.sessions.length, 0);
    assert.equal(result.remaining[0].minutes, 45);
});

test('scheduler does not mutate original tasks', () => {
    const tasks = [
        {id: 'a', title: 'Mathematics', minutes: 90}
    ];

    const original = structuredClone(tasks);

    schedule(tasks, prefs, date);

    assert.deepEqual(tasks, original);
});

test('review interval is capped at sixty days', () => {
    const result = nextReview({interval: 40}, true, date);
    assert.equal(result.interval, 60);
});

test('zero daily capacity produces no sessions', () => {
    const result = schedule([
        {id: 'a', title: 'Physics', minutes: 60}
    ], {...prefs, hours: 0}, date);

    assert.equal(result.sessions.length, 0);
    assert.equal(result.remaining[0].minutes, 60);
});

test('non-finite task duration is ignored', () => {
    const result = schedule([
        {id: 'a', title: 'Invalid duration', minutes: Infinity}
    ], prefs, date);

    assert.equal(result.sessions.length, 0);
    assert.equal(result.remaining.length, 0);
});

test('invalid daily study hours are handled safely', () => {
    const result = schedule([
        {id: 'a', title: 'Physics', minutes: 60}
    ], {...prefs, hours: 'invalid'}, date);

    assert.equal(result.sessions.length, 0);
    assert.equal(result.remaining[0].minutes, 60);
});

test('invalid review interval falls back safely', () => {
    const result = nextReview(
        {interval: 'invalid'}, true, date
    );

    assert.equal(result.interval, 1);
});

test('daily study hours cannot exceed calendar capacity', () => {
    const result = schedule([
        {
            id: 'a',
            title: 'Large task',
            minutes: 2000
        }
    ], {
        ...prefs,
        days: 1,
        hours: 1000000,
        session: 60
    }, date);

    const allocated = result.sessions.reduce(
        (total, session) => total + session.minutes,
        0
    );

    assert.equal(allocated, 1440);
    assert.equal(result.remaining[0].minutes, 560);
});

test('negative study hours produce no sessions', () => {
    const result = schedule([
        {id: 'a', title: 'Physics', minutes: 60}
    ], {...prefs, hours: -5}, date);

    assert.equal(result.sessions.length, 0);
    assert.equal(result.remaining[0].minutes, 60);
});

test('deadline priorities remain consistent throughout the day', () => {
    const tasks = [
        {
            id: 'tomorrow',
            title: 'Tomorrow task',
            minutes: 30,
            deadline: '2026-12-15',
            difficulty: 5
        },
        {
            id: 'today',
            title: 'Today task',
            minutes: 30,
            deadline: '2026-12-14',
            difficulty: 1
        }
    ];

    const morning = schedule(
        tasks, prefs, new Date(2026, 11, 14, 0)
    );

    const evening = schedule(
        tasks, prefs, new Date(2026, 11, 14, 23, 30)
    );

    assert.equal(morning.sessions[0].taskId, 'today');
    assert.equal(evening.sessions[0].taskId, 'today');
});

test('invalid calendar deadlines do not discard tasks', () => {
    const result = schedule([
        {
            id: 'a',
            title: 'Invalid deadline',
            minutes: 25,
            deadline: '2026-02-30'
        }
    ], prefs, date);

    assert.equal(result.sessions.length, 1);
});

test('custom session breaks affect offsets', () => {
    const result = schedule([
        {id: 'a', title: 'Math', minutes: 60}
    ], {
        ...prefs,
        breakMinutes: 5
    }, date);

    assert.deepEqual(
        result.sessions.map(session => session.offset),
        [0, 30, 60]
    );
});

test('zero-minute breaks are supported', () => {
    const result = schedule([
        {id: 'a', title: 'Physics', minutes: 60}
    ], {
        ...prefs,
        breakMinutes: 0
    }, date);

    assert.deepEqual(
        result.sessions.map(session => session.offset),
        [0, 25, 50]
    );
});

test('review intervals use whole days', () => {
    const result = nextReview(
        {interval: 1.25},
        true,
        date
    );

    assert.equal(result.interval, 2);
    assert.equal(result.due, '2026-12-16');
});

test('scheduled and remaining minutes conserve original workload', () => {
    const tasks = [
        {id: 'a', title: 'Math', minutes: 65},
        {id: 'b', title: 'Physics', minutes: 80}
    ];

    const result = schedule(
        tasks,
        {...prefs, days: 2},
        date
    );

    const scheduled = result.sessions.reduce(
        (sum, item) => sum + item.minutes,
        0
    );

    const remaining = result.remaining.reduce(
        (sum, item) => sum + item.minutes,
        0
    );

    assert.equal(scheduled, 120);
    assert.equal(remaining, 25);
    assert.equal(scheduled + remaining, 145);
});

test('planning horizon never exceeds ninety days', () => {
    const result = schedule([
        {
            id: 'a',
            title: 'Large task',
            minutes: 100000
        }
    ], {
        days: 1000,
        hours: 1,
        session: 60,
        weekends: true
    }, date);

    assert.equal(result.sessions.length, 90);

    const dates = new Set(
        result.sessions.map(session => session.date)
    );

    assert.equal(dates.size, 90);
});
