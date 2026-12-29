export const day = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function finiteNumber(value, fallback = 0) {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
}

function calendarDayNumber(value) {
    if (
        typeof value !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        return null;
    }

    const timestamp = Date.parse(
        value + 'T00:00:00Z'
    );

    if (!Number.isFinite(timestamp)) {
        return null;
    }

    if (
        new Date(timestamp).toISOString().slice(0, 10) !== value
    ) {
        return null;
    }

    return timestamp / 86400000;
}

function normalizeDeadline(value) {
    return calendarDayNumber(value) === null
        ? null
        : value;
}

export function schedule(tasks, prefs, today = new Date()) {
    const pending = tasks
        .filter(task => task.status !== 'done')
        .map(task => ({
            ...task,
            deadline: normalizeDeadline(task.deadline),
            left: Math.max(0, finiteNumber(task.minutes))
        }));

    const sessions = [];

    const days = Math.min(
        90,
        Math.max(1, Math.ceil(finiteNumber(prefs.days, 14) || 14))
    );

    const dailyCapacity = Math.max(
        0,
        Math.min(24, Math.max(0, finiteNumber(prefs.hours))) * 60
    );

    const sessionLimit = Math.max(
        1,
        finiteNumber(prefs.session, 50) || 50
    );

    const breakMinutes = Math.min(
        60,
        Math.max(
            0,
            Math.round(finiteNumber(prefs.breakMinutes ?? 10, 10))
        )
    );

    for (let i = 0; i < days; i++) {
        const currentDate = new Date(today);
        currentDate.setDate(currentDate.getDate() + i);

        if (
            !prefs.weekends &&
            [0, 6].includes(currentDate.getDay())
        ) {
            continue;
        }

        const date = day(currentDate);
        let capacity = dailyCapacity;
        let offset = 0;

        while (capacity > 0) {
            const eligible = pending.filter(task =>
                task.left > 0 &&
                (!task.deadline || task.deadline >= date)
            );

            if (!eligible.length) break;

            const score = task => {
                const difference = task.deadline
                    ? calendarDayNumber(task.deadline) -
                        calendarDayNumber(date)
                    : 30;

                const delta = Math.max(
                    0,
                    finiteNumber(difference, 30)
                );

                const difficulty = finiteNumber(
                    task.difficulty || 3,
                    3
                );

                return (
                    60 / (1 + delta) +
                    difficulty * 5 +
                    Math.min(task.left / 60, 10)
                );
            };

            eligible.sort((a, b) => score(b) - score(a));

            const task = eligible[0];

            const minutes = Math.min(
                task.left,
                capacity,
                sessionLimit
            );

            sessions.push({
                taskId: task.id,
                title: task.title,
                date,
                minutes,
                offset
            });

            task.left -= minutes;
            capacity -= minutes;
            offset += minutes + breakMinutes;
        }
    }

    return {
        sessions,
        remaining: pending
            .filter(task => task.left > 0)
            .map(task => ({
                title: task.title,
                minutes: task.left
            }))
    };
}

export function nextReview(card, known, now = new Date()) {
    const previousInterval = finiteNumber(card.interval);

    const interval = known
        ? Math.min(60, Math.max(1, Math.floor(previousInterval * 2)))
        : 1;

    const date = new Date(now);
    date.setDate(date.getDate() + interval);

    return {
        ...card,
        interval,
        due: day(date)
    };
}





