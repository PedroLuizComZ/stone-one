import nodemailer from "nodemailer";

export async function POST(request: Request) {
  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: "Todos os campos são obrigatórios." }), {
      status: 400,
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `Contato Site <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER,
      replyTo: email,
      subject: "Novo contato pelo site - Stone One",
      html: `<p><strong>Nome:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Mensagem:</strong><br/>${message}</p>`,
    });

    return new Response(JSON.stringify({ message: "Mensagem enviada com sucesso!" }), {
      status: 200,
    });
  } catch (error) {
    console.error("Erro ao enviar email:", error);
    return new Response(JSON.stringify({ error: "Erro ao enviar email." }), {
      status: 500,
    });
  }
}
