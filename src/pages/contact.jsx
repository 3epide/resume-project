import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("پیام شما با موفقیت ارسال شد 🚀");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div
        className="card shadow-lg p-4"
        style={{ maxWidth: "800px", width: "100%", borderRadius: "15px" }}
      >
        <h2 className="text-center mb-4">تماس با من</h2>

        <p className="text-center text-muted">
          در صورت تمایل به همکاری یا ارتباط، از طریق فرم زیر یا شبکه‌های اجتماعی با من در تماس باشید.
        </p>

        {/* فرم تماس */}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="نام شما"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="ایمیل شما"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <textarea
              name="message"
              className="form-control"
              rows="4"
              placeholder="پیام شما..."
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button className="btn btn-dark w-100">ارسال پیام</button>
        </form>

        <hr className="my-4" />

        {/* اطلاعات تماس */}
        <div className="text-center">
          <p>📧 Email: <a href="mailto:example@email.com">spd.81.2002@gamil.com</a></p>
          <p>
            💻 GitHub:{" "}
            <a href="https://github.com/username" target="_blank" rel="noreferrer">
              github.com/3epide
            </a>
          </p>
          <p>
            🔗 LinkedIn:{" "}
            <a href="https://linkedin.com/in/username" target="_blank" rel="noreferrer">
              linkedin.com/in/username
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contact;

