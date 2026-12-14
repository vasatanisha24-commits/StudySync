
 // Vercel Node function.
 // AI is available to all verified Firebase users.

export default async function handler(req, res) {

    if (req.method !== 'POST') {
        return res.status(405).json({
            error: 'POST required'
        });
    }

    const {
        GEMINI_API_KEY,
        FIREBASE_WEB_API_KEY,
        GEMINI_MODEL
    } = process.env;

    if (!GEMINI_API_KEY ||
        !FIREBASE_WEB_API_KEY ||
        !GEMINI_MODEL) {

        return res.status(503).json({
            error: 'AI has not been configured by the site owner.'
        });
    }

    try {

        // Verify Firebase authentication token

        const token = req.headers.authorization
            ?.match(/^Bearer (.+)$/)?.[1];

        if (!token) {
            return res.status(401).json({
                error: 'Sign in first.'
            });
        }

        const check = await fetch(
            'https://identitytoolkit.googleapis.com/v1/accounts:lookup?key='
            + encodeURIComponent(FIREBASE_WEB_API_KEY),
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    idToken: token
                })
            }
        );

        const account = (await check.json()).users?.[0];

        if (!check.ok || !account?.emailVerified) {
            return res.status(401).json({
                error: 'Verified account required.'
            });
        }

        // All verified users can access AI.
        // No email allowlist required.

        const prompt = req.body?.prompt;

        if (typeof prompt !== 'string' ||
            !prompt.trim() ||
            prompt.length > 4000) {

            return res.status(400).json({
                error: 'Enter a question under 4000 characters.'
            });
        }

        // Send question to Gemini

        const r = await fetch(
            'https://generativelanguage.googleapis.com/v1beta/models/'
            + encodeURIComponent(GEMINI_MODEL)
            + ':generateContent',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                    'x-goog-api-key': GEMINI_API_KEY
                },

                body: JSON.stringify({

                    systemInstruction: {
                        parts: [{
                            text: 'You are SyncAI, a helpful student study assistant. Give accurate, clear educational explanations, examples, summaries and quizzes. If asked for JSON, return only valid JSON.'
                        }]
                    },

                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }],

                    generationConfig: {
                        maxOutputTokens: 1200
                    }
                })
            }
        );

        const j = await r.json();

        // Improved error handling

        if (!r.ok) {

            console.error('Gemini API error', {
                status: r.status,
                code: j.error?.status
            });

            if (r.status === 429) {
                return res.status(429).json({
                    error: 'AI usage limit reached. Please try again later.'
                });
            }

            return res.status(502).json({
                error: `Gemini API error (${r.status}): ${
                    j.error?.status || 'Provider unavailable'
                }`
            });
        }

        const text = j.candidates?.[0]?.content?.parts
            ?.map(p => p.text || '')
            .join('');

        return res.status(200).json({
            text: text || 'No response generated.'
        });

    } catch (error) {

        console.error('SyncAI request failed:', error.name);

        return res.status(500).json({
            error: 'AI request failed. Please try again.'
        });
    }
}
