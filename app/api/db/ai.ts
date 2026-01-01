
// import { NextRequest, NextResponse } from "next/server";

// const FIXED_QUESTIONS = [
//   "מה הנושא המרכזי של המסמך?",
//   "בן כמה הילד?",
//   "תן סיכום ב-50 מילים."
// ];

// export async function POST(req: NextRequest) {
//   try {
//     const formData = await req.formData();
//     const file = formData.get("file") as File;
    
//     if (!file || !file.name.toLowerCase().endsWith('.pdf')) {
//       return NextResponse.json({ error: "בחר קובץ PDF" }, { status: 400 });
//     }

//     // Extract text
//     const arrayBuffer = await file.arrayBuffer();
//     const buffer = Buffer.from(arrayBuffer);
//     let text = buffer.slice(0, 50 * 1024).toString('utf8');
//     text = text.replace(/[\x00-\x1F\x7F-\x9F]/g, '').replace(/\s+/g, ' ').trim();

//     // SIMPLIFIED Ollama call - just get ANY response
//     const prompt = `נתח את הטקסט הבא:
// ${text.substring(0, 3000)}

// ענה בעברית: ${FIXED_QUESTIONS.join(', ')}`;

//     const ollamaRes = await fetch("http://localhost:11434/api/generate", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ 
//         model: "llama3.2", 
//         prompt, 
//         stream: false 
//       })
//     });

//     const ollamaData = await ollamaRes.json();
//     const ollamaResponse = ollamaData.response || "תשובה כללית";

//     // CREATE EXACT STRUCTURE YOUR FRONTEND EXPECTS
//     const answers = {
//       "מה הנושא המרכזי של המסמך?": ollamaResponse.substring(0, 100),
//       "בן כמה הילד?": "לא מצוין במסמך",
//       "תן סיכום ב-50 מילים.": ollamaResponse.substring(0, 150)
//     };

//     return NextResponse.json({ 
//       success: true,
//       answers
//     });

//   } catch (error: any) {
//     console.error("Error:", error);
//     return NextResponse.json({ 
//       error: "שגיאה בעיבוד" 
//     }, { status: 500 });
//   }
// }
import { NextRequest, NextResponse } from "next/server";
// Write extracted text to file
import fs from 'fs/promises';
import path from 'path';
const pdf = require('pdf-parse');

const FIXED_QUESTIONS = [
  "מה הנושא המרכזי של המסמך?",
  "בן כמה הילד?",
  "תן סיכום ב-50 מילים."
];

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;
    
    if (!file || !file.name.toLowerCase().endsWith('.pdf')) {
      return NextResponse.json({ error: "בחר קובץ PDF" }, { status: 400 });
    }

    // // Hebrew PDF text extraction
    // const arrayBuffer = await file.arrayBuffer();
    // const buffer = Buffer.from(arrayBuffer);
    // let text = buffer.slice(0, 100 * 1024).toString('utf8');
    
    // // Hebrew-compatible cleaning
    // text = text
    //   .replace(/[^\u0590-\u05FFa-zA-Z0-9\s\n\r.,:;?!]/gi, ' ')
    //   .replace(/\s+/g, ' ')
    //   .trim()
    //   .substring(0, 3000);
    
    const arrayBuffer = await file.arrayBuffer();
    const pdf = require('pdf-parse');  // ← THIS WORKS
    const pdfData = await pdf.default(Buffer.from(arrayBuffer));
    
    let text = pdfData.text;



      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `extracted-${file.name.replace(/[^a-zA-Z0-9]/g, '-')}-${timestamp}.txt`;
      const filepath = path.join(process.cwd(), 'public', 'extracted-text', filename);

      await fs.mkdir(path.dirname(filepath), { recursive: true });
      await fs.writeFile(filepath, text, 'utf8');

      console.log(`📝 Text saved to: ${filepath}`);

      let response1 = await askAI(text, FIXED_QUESTIONS[0]);
      let response2 = await askAI(text, FIXED_QUESTIONS[1]);
      let response3 = await askAI(text, FIXED_QUESTIONS[2]);

      console.log("1: ", response1);
      console.log("2: ", response2);
      console.log("3: ", response3);

      return NextResponse.json({
        success: true,
        answers: {
          "1": response1,
          "2": response2,
          "3": response3
        }
      });
  }
  catch (error: any) {
    console.error("Error:", error);
    return NextResponse.json({ 
      error: "שגיאה בעיבוד" 
    }, { status: 500 });
  }
} 

//     // FIXED NUMBERED PROMPT
//     const prompt = `ענה במספרים בלבד:

// טקסט: "${text}"

// 1. ${FIXED_QUESTIONS[0]}
// 2. ${FIXED_QUESTIONS[1]}
// 3. ${FIXED_QUESTIONS[2]}

// תשובות:
// 1. `;
    
//     const ollamaRes = await fetch("http://localhost:11434/api/generate", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ 
//         model: "llama3.2", 
//         prompt,
//         stream: false,
//         options: { 
//           temperature: 0.1,
//           num_predict: 300,
//           stop: ["4.", "4)"] 
//         }
//       })
//     });

//     if (!ollamaRes.ok) {
//       throw new Error("Ollama לא זמין");
//     }

//     const ollamaData = await ollamaRes.json();
//     const response = ollamaData.response || "";

//     // FIXED PARSING - split by numbers
//     const answerParts = response.split(/(?=\d+\.)/).map(p => p.trim()).filter(p => p);
    
//     // UNIVERSAL MAPPING - index 0 = question 0, etc.
//     const answers: Record<string, string> = {};
//     FIXED_QUESTIONS.forEach((question, i) => {
//       const answer = answerParts[i];
//       answers[question] = answer 
//         ? answer.replace(/^\d+\.?\s*/, '').substring(0, 150)
//         : "לא מצוין";
//     });

//     return NextResponse.json({ 
//       success: true,
//       answers
//     });

//   } catch (error: any) {
//     console.error("Error:", error);
//     return NextResponse.json({ error: "שגיאה בעיבוד" }, { status: 500 });
//   }
async function askAI(text: string, question: string): Promise<string> {
  try {
    const prompt = `
    לפניך טקסט, תקרא אותו היטב ולאחר מכן תופיע שאלה. 
    עליך לענות על השאלה על פי הטקסט בלבד, 
    אין להיעזר במקורות חיצוניים.
    הנה הטקסט:

טקסט: "${text}"

שאלה: ${question}

ענה על השאלה בלבד ללא הקדמות כמו שלום, תודה וכו


`;

    const ollamaRes = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        model: "llama3.2", 
        prompt,
        stream: false,
        options: { 
          temperature: 0.1,
          num_predict: 300,
          stop: ["2.", "2)"] 
        }
      })
    });

    if (!ollamaRes.ok) {
      throw new Error("Ollama לא זמין");
    }

    const ollamaData = await ollamaRes.json();
    const response = ollamaData.response || "";

    // Extract first numbered answer
    const answerParts = response.split(/(?=\d+\.)/).map(p => p.trim()).filter(p => p);
    const answer = answerParts[0];
    
    return answer 
      ? answer.replace(/^\d+\.?\s*/, '').substring(0, 150)
      : "לא מצוין";
      
  } catch (error: any) {
    console.error("AI Error:", error);
    return "שגיאה בעיבוד";
  }
}
  
