import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request) {
  try {
    const { name, email, phone, location, jobTitle, summary, skills, experience, education } = await request.json();

    const completion = await groq.chat.completions.create ({
        model: "llama-3.3-70b-versatile",
        messages: [
            {
                role: "system",
                content: `you are an expert resume writer with 10+ years of experience helping people land jobs at top companies.
                You write compelling, ATS-optimized resumes that get interviews.
                Always respond in clean markdown format with proper sections.
                Make the content sound professional, confident and impactful.
                Use strong action verbs. Quantify achievements where possible.`
            },
            {
                role: "user",
                content: `write a professional resume for this person:
                Name: ${name}
                Email: ${email}
                Phone: ${phone}
                Location: ${location}
                Target Job Title: ${jobTitle}
                Professional Summary: ${summary}
                Skills: ${skills}
                Work Experience: ${experience}
                Education: ${education}

                Generate a complete, polised, ATS-friendly resume in markdown. Make it impressive and tailored to the target job tittle.`,
            }
        ]
    })

    const resume = completion.choices[0].message.content;
    return Response.json({ resume });

  } catch (error) {
    console.error("Error:", error);
    return Response.json({resume: "Error generating resume: " + error.message}, { status: 500 });
  }
}