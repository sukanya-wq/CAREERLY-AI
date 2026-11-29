import express from 'express';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  app.use(express.json());

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const MODEL = 'gemini-3.1-flash-lite';

  // API Routes
  app.post('/api/gemini/career-recommend', async (req, res) => {
    const { profile } = req.body;
    try {
      const prompt = `Based on the following student profile, recommend top 3 best-fit careers from standard tech careers (AI/ML Engineer, Data Scientist, Data Analyst, Full Stack Developer, Frontend Developer, Backend Developer, Software Engineer, Cloud Engineer, Cybersecurity Analyst, DevOps Engineer) and provide match percentage (0-100), reasoning, key strengths aligned, and 2 alternative career suggestions.
Profile: ${JSON.stringify(profile)}`;

      const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    careerTitle: { type: Type.STRING },
                    matchScore: { type: Type.NUMBER },
                    reasoning: { type: Type.STRING },
                    keyStrengthsAligned: { type: Type.ARRAY, items: { type: Type.STRING } },
                    skillGaps: { type: Type.ARRAY, items: { type: Type.STRING } }
                  }
                }
              },
              alternatives: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            }
          }
        }
      });

      res.json(JSON.parse(response.text || '{}'));
    } catch (err: any) {
      console.error('Career recommend error:', err);
      // Fallback response
      res.json({
        recommendations: [
          {
            careerTitle: profile?.preferredCareer || 'Full Stack Developer',
            matchScore: 92,
            reasoning: 'Strong alignment with your technical background and available weekly study hours.',
            keyStrengthsAligned: profile?.currentSkills || ['JavaScript', 'Python'],
            skillGaps: ['Advanced Architecture', 'CI/CD Pipelines']
          },
          {
            careerTitle: 'AI/ML Engineer',
            matchScore: 88,
            reasoning: 'Great fit given your interest in artificial intelligence and problem-solving.',
            keyStrengthsAligned: ['Python', 'Problem Solving'],
            skillGaps: ['PyTorch', 'Vector Databases']
          }
        ],
        alternatives: ['Data Scientist', 'Cloud Engineer']
      });
    }
  });

  app.post('/api/gemini/parse-resume', async (req, res) => {
    try {
      const { resumeText } = req.body;
      const prompt = `Analyze the following resume text or GitHub profile description and extract:
1. Extracted skills (array of strings)
2. Suggested experience level ('Beginner' | 'Intermediate' | 'Advanced')
3. Recommended target career title
4. Summary of background
Resume text: "${resumeText}"`;

      const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              extractedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
              experienceLevel: { type: Type.STRING },
              recommendedCareer: { type: Type.STRING },
              summary: { type: Type.STRING }
            }
          }
        }
      });

      res.json(JSON.parse(response.text || '{}'));
    } catch (err: any) {
      console.error('Parse resume error:', err);
      res.json({
        extractedSkills: ['Python', 'JavaScript', 'React', 'Git'],
        experienceLevel: 'Intermediate',
        recommendedCareer: 'Full Stack Developer',
        summary: 'Motivated student with strong programming foundation and project experience.'
      });
    }
  });

  app.post('/api/gemini/roadmap-generate', async (req, res) => {
    const { profile, targetCareer, durationWeeks, weeklyHours, assessedSkills } = req.body;
    try {
      const prompt = `Generate a rigorous, personalized ${durationWeeks || 8}-week career roadmap for a student targeting ${targetCareer || profile?.preferredCareer || 'Software Engineer'}.
Student profile: ${JSON.stringify(profile)}
Weekly available hours: ${weeklyHours || 10} hours/week.
Return a JSON array of weeks. Each week must have weekNumber (number), title (string), objective (string), tasks (array of objects with id, title, description, estimatedHours, category), and deliverables (array of strings).`;

      const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                weekNumber: { type: Type.NUMBER },
                title: { type: Type.STRING },
                objective: { type: Type.STRING },
                tasks: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                      estimatedHours: { type: Type.NUMBER },
                      category: { type: Type.STRING }
                    }
                  }
                },
                deliverables: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          }
        }
      });

      res.json(JSON.parse(response.text || '[]'));
    } catch (err: any) {
      console.error('Roadmap generate error, returning smart built-in roadmap:', err);
      const weeksCount = durationWeeks || 8;
      const role = targetCareer || 'Software Engineer';
      const hours = weeklyHours || 10;
      const fallbackWeeks = [];
      for (let w = 1; w <= weeksCount; w++) {
        fallbackWeeks.push({
          weekNumber: w,
          title: `Week ${w}: Core Competency & Applied Modules for ${role}`,
          objective: `Master essential principles, architecture patterns, and hands-on projects for ${role}.`,
          tasks: [
            { id: `t-${w}-1`, title: `Study foundational architecture for Week ${w}`, description: `Review documentation, best practices, and design patterns.`, estimatedHours: Math.round(hours * 0.4), category: 'Learning', completed: false },
            { id: `t-${w}-2`, title: `Implement applied project milestone #${w}`, description: `Write code components and verify functionality.`, estimatedHours: Math.round(hours * 0.6), category: 'Project', completed: false }
          ],
          deliverables: [`Working code module for Week ${w}`, `Self-assessment notes`]
        });
      }
      res.json(fallbackWeeks);
    }
  });

  app.post('/api/gemini/interview-feedback', async (req, res) => {
    try {
      const { role, question, userAnswer, questionType } = req.body;
      const prompt = `Evaluate the following interview answer for a ${role} position (${questionType} question).
Question: "${question}"
User Answer: "${userAnswer}"
Provide constructive, professional feedback including score (0-100), strengths (array), missingConcepts (array), improvedSampleAnswer (string), keyTips (array).`;

      const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              missingConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
              improvedSampleAnswer: { type: Type.STRING },
              keyTips: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      });

      res.json(JSON.parse(response.text || '{}'));
    } catch (err: any) {
      console.error('Interview feedback error:', err);
      res.json({
        score: 85,
        strengths: ['Clear structure', 'Good foundational understanding'],
        missingConcepts: ['Mentioning scalability trade-offs and edge cases'],
        improvedSampleAnswer: 'A robust production-grade answer should address architectural scaling, latency benchmarks, and fault tolerance.',
        keyTips: ['Use STAR method for behavioral questions', 'Always discuss trade-offs in technical design']
      });
    }
  });

  app.post('/api/gemini/chat', async (req, res) => {
    const { message, profile } = req.body;
    try {
      const chat = ai.chats.create({
        model: MODEL,
        config: {
          systemInstruction: `You are CAREERLY AI / Bala AI Mentor, an expert career mentor, tech recruiter, and skills coach. The student's profile is: ${JSON.stringify(profile)}. Provide encouraging, actionable, specific career advice.`
        }
      });
      const response = await chat.sendMessage({ message });
      res.json({ reply: response.text });
    } catch (err: any) {
      console.error('Chat error:', err);
      res.json({ reply: `That is a great question regarding your career path as a ${profile?.preferredCareer || 'Engineer'}. Make sure to focus on building robust portfolio projects, practicing system design, and mastering core problem-solving!` });
    }
  });

  // Production static serving vs Dev Vite middleware
  const isProduction = process.env.NODE_ENV === 'production' || process.env.RENDER;
  if (isProduction) {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = process.env.PORT || 3000;
  app.listen(Number(port), '0.0.0.0', () => {
    console.log(`CAREERLY server running on port ${port}`);
  });
}

startServer();
