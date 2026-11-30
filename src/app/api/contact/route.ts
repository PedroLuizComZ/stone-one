import nodemailer from "nodemailer";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  const { name, email, phone, projectType, heardFrom, message } =
    await request.json();

  if (!name || !email || !message) {
    return new Response(
      JSON.stringify({ error: "Todos os campos são obrigatórios." }),
      { status: 400 },
    );
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return new Response(JSON.stringify({ error: "Email inválido." }), {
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

    const optionalRows = [
      phone && `<p><strong>Telefone/WhatsApp:</strong> ${escapeHtml(phone)}</p>`,
      projectType &&
        `<p><strong>Tipo de projeto:</strong> ${escapeHtml(projectType)}</p>`,
      heardFrom &&
        `<p><strong>Como conheceu:</strong> ${escapeHtml(heardFrom)}</p>`,
    ]
      .filter(Boolean)
      .join("\n");

    await transporter.sendMail({
      from: `Contato Site <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER,
      replyTo: email,
      subject: "Novo contato pelo site - Stone One",
      html: `<p><strong>Nome:</strong> ${escapeHtml(name)}</p>
             <p><strong>Email:</strong> ${escapeHtml(email)}</p>
             ${optionalRows}
             <p><strong>Mensagem:</strong><br/>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`,
    });

    return new Response(
      JSON.stringify({ message: "Mensagem enviada com sucesso!" }),
      { status: 200 },
    );
  } catch (error) {
    console.error("Erro ao enviar email:", error);
    return new Response(JSON.stringify({ error: "Erro ao enviar email." }), {
      status: 500,
    });
  }
}
