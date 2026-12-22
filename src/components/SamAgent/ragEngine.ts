import { RAW_PORTFOLIO_DOCUMENT } from './sachinRawDocument';

export interface DocumentChunk {
  id: string;
  section: string;
  title: string;
  content: string;
  tokens: string[];
}

export interface RagResponse {
  answer: string;
  sources: string[];
  actions: { label: string; actionType: 'scroll' | 'link' | 'download' | 'query'; target: string }[];
  chunksUsed: number;
}

// 1. Dynamic Markdown Document Chunker
export function chunkDocument(document: string, maxChunkLength = 650, overlap = 80): DocumentChunk[] {
  const lines = document.split('\n');
  const chunks: DocumentChunk[] = [];

  let currentSection = 'General';
  let currentTitle = 'Overview';
  let buffer: string[] = [];

  const flushBuffer = () => {
    if (buffer.length === 0) return;
    const content = buffer.join('\n').trim();
    if (content.length > 20) {
      const tokens = tokenize(content);
      chunks.push({
        id: `chunk-${chunks.length + 1}`,
        section: currentSection,
        title: currentTitle,
        content,
        tokens,
      });
    }
    buffer = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Detect Markdown Headers
    if (line.startsWith('# ')) {
      flushBuffer();
      currentSection = line.replace(/^#+\s*/, '').trim();
      currentTitle = currentSection;
      continue;
    } else if (line.startsWith('## ')) {
      flushBuffer();
      currentSection = line.replace(/^#+\s*/, '').trim();
      currentTitle = currentSection;
      continue;
    } else if (line.startsWith('### ')) {
      flushBuffer();
      currentTitle = line.replace(/^#+\s*/, '').trim();
      buffer.push(line);
      continue;
    }

    buffer.push(line);

    const currentLen = buffer.join('\n').length;
    if (currentLen >= maxChunkLength) {
      // Create chunk and keep overlap lines
      const content = buffer.join('\n').trim();
      const tokens = tokenize(content);
      chunks.push({
        id: `chunk-${chunks.length + 1}`,
        section: currentSection,
        title: currentTitle,
        content,
        tokens,
      });

      // Keep last 2 lines as overlap
      const overlapLines = buffer.slice(-2);
      buffer = [...overlapLines];
    }
  }

  flushBuffer();
  return chunks;
}

// Tokenizer & Stopword filter
function tokenize(text: string): string[] {
  const stopwords = new Set([
    'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'as',
    'at', 'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'could',
    'did', 'do', 'does', 'doing', 'down', 'during', 'each', 'few', 'for', 'from', 'further', 'had', 'has',
    'have', 'having', 'he', 'her', 'here', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'i', 'if',
    'in', 'into', 'is', 'it', 'its', 'itself', 'just', 'me', 'more', 'most', 'my', 'myself', 'no', 'nor',
    'not', 'of', 'off', 'on', 'once', 'only', 'or', 'other', 'ought', 'our', 'ours', 'ourselves', 'out',
    'over', 'own', 'same', 'she', 'should', 'so', 'some', 'such', 'than', 'that', 'the', 'their', 'theirs',
    'them', 'themselves', 'then', 'there', 'these', 'they', 'this', 'those', 'through', 'to', 'too', 'under',
    'until', 'up', 'very', 'was', 'we', 'were', 'what', 'when', 'where', 'which', 'while', 'who', 'whom',
    'why', 'with', 'would', 'you', 'your', 'yours', 'yourself', 'yourselves'
  ]);

  return text
    .toLowerCase()
    .replace(/[^\w\s.#+]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !stopwords.has(token));
}

// 2. Index raw document at module startup
export const indexedChunks: DocumentChunk[] = chunkDocument(RAW_PORTFOLIO_DOCUMENT);

// 3. Relevance Search / Vector BM25 Scorer
export function retrieveRelevantChunks(query: string, topK = 3): DocumentChunk[] {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return indexedChunks.slice(0, topK);

  const cleanQuery = query.toLowerCase().trim();

  const scored = indexedChunks.map((chunk) => {
    let score = 0;
    const chunkContentLower = chunk.content.toLowerCase();
    const chunkTitleLower = chunk.title.toLowerCase();
    const chunkSectionLower = chunk.section.toLowerCase();

    // Exact phrase matching
    if (chunkContentLower.includes(cleanQuery)) {
      score += 15;
    }

    // Token frequency & density
    for (const qToken of queryTokens) {
      if (chunkTitleLower.includes(qToken)) score += 8;
      if (chunkSectionLower.includes(qToken)) score += 6;

      // Count occurrences in chunk
      const count = (chunkContentLower.match(new RegExp(`\\b${qToken}\\b`, 'g')) || []).length;
      score += count * 2.5;

      if (chunk.tokens.includes(qToken)) {
        score += 3;
      }
    }

    // Boost key sections based on query intent
    if ((cleanQuery.includes('project') || cleanQuery.includes('built')) && chunk.section.toLowerCase().includes('project')) {
      score += 10;
    }
    if ((cleanQuery.includes('intern') || cleanQuery.includes('experience') || cleanQuery.includes('work') || cleanQuery.includes('job')) && chunk.section.toLowerCase().includes('experience')) {
      score += 10;
    }
    if ((cleanQuery.includes('skill') || cleanQuery.includes('stack') || cleanQuery.includes('technology') || cleanQuery.includes('react') || cleanQuery.includes('node')) && chunk.section.toLowerCase().includes('skills')) {
      score += 10;
    }
    if ((cleanQuery.includes('contact') || cleanQuery.includes('email') || cleanQuery.includes('hire') || cleanQuery.includes('phone') || cleanQuery.includes('reach')) && chunk.section.toLowerCase().includes('contact')) {
      score += 10;
    }
    if ((cleanQuery.includes('education') || cleanQuery.includes('college') || cleanQuery.includes('university') || cleanQuery.includes('btech')) && chunk.section.toLowerCase().includes('education')) {
      score += 10;
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  return scored
    .filter((item) => item.score > 0)
    .slice(0, topK)
    .map((item) => item.chunk);
}

// 4. Quick conversational greetings check
function isConversationalGreeting(query: string): boolean {
  const clean = query.toLowerCase().trim();
  const greetings = ['hi', 'hello', 'hey', 'hii', 'hiii', 'hola', 'sup', 'yo', 'good morning', 'good evening', 'namaste', 'who are you', 'what is your name'];
  return greetings.includes(clean) || clean.startsWith('hi sam') || clean.startsWith('hello sam');
}

// 5. Intelligent Local RAG Synthesizer (Zero Emojis, Human Tone)
function localSynthesize(query: string, chunks: DocumentChunk[]): string {
  if (isConversationalGreeting(query)) {
    return `**Hello, I am Sam** — Sachin's interactive portfolio guide.\n\nI have read and indexed Sachin's entire resume, technical skills, project portfolio, and work history. Feel free to ask any question about his experience, frameworks, or availability.`;
  }

  if (chunks.length === 0) {
    return `Based on Sachin's verified documents, Sachin Kumar Vishwakarma is a **Full Stack Software Developer** proficient in **React, Node.js, Express, MySQL, MongoDB, and .NET Core** with 2 software internships at **Eimple Labs**.\n\nYou can ask about his specific projects (Funfinity, Campus ERP, KriyaHub), tech stack, or contact information.`;
  }

  // Synthesize from top chunks
  const primary = chunks[0];
  const secondary = chunks[1];

  let result = `Based on Sachin's portfolio documentation regarding **"${query}"**:\n\n`;

  result += `${primary.content.trim()}\n\n`;

  if (secondary && secondary.id !== primary.id && secondary.title !== primary.title) {
    result += `**Additional Details (${secondary.title})**:\n${secondary.content.trim()}`;
  }

  return result;
}

// 6. Dynamic Actions Extractor based on Context
function extractDynamicActions(query: string, contextText: string) {
  const actions: { label: string; actionType: 'scroll' | 'link' | 'download' | 'query'; target: string }[] = [];
  const text = (query + ' ' + contextText).toLowerCase();

  if (text.includes('project') || text.includes('funfinity') || text.includes('erp') || text.includes('kriyahub')) {
    actions.push({ label: 'View Projects', actionType: 'scroll', target: 'projects' });
  }

  if (text.includes('funfinity') || text.includes('game')) {
    actions.push({ label: 'Open Funfinity Live', actionType: 'link', target: 'https://fun-finity.vercel.app' });
  }

  if (text.includes('resume') || text.includes('cv') || text.includes('download') || text.includes('education')) {
    actions.push({ label: 'Download Resume (PDF)', actionType: 'download', target: '/SachinVishw.pdf' });
  }

  if (text.includes('contact') || text.includes('hire') || text.includes('email') || text.includes('whatsapp') || text.includes('reach')) {
    actions.push({ label: 'Direct Connect Hub', actionType: 'scroll', target: 'contact' });
    actions.push({ label: 'Send Email', actionType: 'link', target: 'mailto:sachinvishw193@gmail.com' });
    actions.push({ label: 'WhatsApp', actionType: 'link', target: 'https://wa.me/917209823085' });
  }

  if (text.includes('skill') || text.includes('stack') || text.includes('react') || text.includes('node') || text.includes('backend')) {
    actions.push({ label: 'View Skills', actionType: 'scroll', target: 'skills' });
    actions.push({ label: 'GitHub Repositories', actionType: 'link', target: 'https://github.com/SachiinVishwakarma' });
  }

  if (text.includes('experience') || text.includes('intern') || text.includes('eimple')) {
    actions.push({ label: 'Experience Timeline', actionType: 'scroll', target: 'experience' });
  }

  // Ensure at least 2 default options if empty
  if (actions.length === 0) {
    actions.push({ label: 'Top Projects', actionType: 'scroll', target: 'projects' });
    actions.push({ label: 'Contact Sachin', actionType: 'scroll', target: 'contact' });
    actions.push({ label: 'Download Resume (PDF)', actionType: 'download', target: '/SachinVishw.pdf' });
  }

  // Deduplicate by label
  const seen = new Set<string>();
  return actions.filter((act) => {
    if (seen.has(act.label)) return false;
    seen.add(act.label);
    return true;
  }).slice(0, 4);
}

// 7. Full RAG + LLM Query Processor
export async function querySamRAG(userQuery: string): Promise<RagResponse> {
  const cleanQuery = userQuery.trim();
  if (!cleanQuery) {
    return {
      answer: 'Please type a question regarding Sachin\'s background, projects, or skills.',
      sources: [],
      actions: [],
      chunksUsed: 0,
    };
  }

  // Step A: Retrieve relevant chunks dynamically from raw document
  const relevantChunks = retrieveRelevantChunks(cleanQuery, 3);
  const contextBlock = relevantChunks.map((c, idx) => `[Context Chunk ${idx + 1}: ${c.section} - ${c.title}]\n${c.content}`).join('\n\n---\n\n');
  const sources = relevantChunks.map((c) => `${c.section} (${c.title})`);

  // Step B: Check for Gemini API key
  const apiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || (typeof window !== 'undefined' && (window as any).__GEMINI_API_KEY);

  if (apiKey) {
    try {
      const systemInstruction = `You are Sam, Sachin Kumar Vishwakarma's personal portfolio AI assistant and guide.
You have been provided with real verified context chunks from Sachin's resume and portfolio documents.
Answer the visitor's question directly, concisely, and accurately based ONLY on the provided context chunks.
STRICT RULES:
1. Do NOT hallucinate or make up skills or facts not in the context.
2. Maintain a professional, human, helpful tone.
3. Under NO circumstances use ANY emojis (no smileys, rockets, sparkles, hands, etc.).
4. Use clean Markdown formatting (**bold**, bullet points, links) where helpful.
5. If the context does not contain the answer, politely state what is known from his profile and invite them to contact Sachin directly.`;

      const promptPayload = {
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `${systemInstruction}\n\n=== RETRIEVED RESUME CONTEXT CHUNKS ===\n${contextBlock}\n\n=== USER QUESTION ===\n${cleanQuery}`
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 600,
        }
      };

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(promptPayload),
        }
      );

      if (response.ok) {
        const data = await response.json();
        let generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (generatedText) {
          // Extra safety check: strip any accidentally generated emojis
          generatedText = generatedText.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim();

          const actions = extractDynamicActions(cleanQuery, contextBlock);
          return {
            answer: generatedText,
            sources: sources.length > 0 ? sources : ['Sachin Portfolio Document'],
            actions,
            chunksUsed: relevantChunks.length,
          };
        }
      }
    } catch (err) {
      console.warn('Gemini API call failed, falling back to local semantic synthesis:', err);
    }
  }

  // Step C: Fallback to high-fidelity Local RAG synthesis
  const localAnswer = localSynthesize(cleanQuery, relevantChunks);
  const actions = extractDynamicActions(cleanQuery, contextBlock);

  return {
    answer: localAnswer,
    sources: sources.length > 0 ? sources : ['Sachin Portfolio Document'],
    actions,
    chunksUsed: relevantChunks.length,
  };
}
