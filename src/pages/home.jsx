function Home() {
    return (
        <section id="home" className="container min-vh-100 d-flex align-items-center">
            <div className="row w-100 align-items-center">

                {/* عکس */}
                <div className="col-md-5 text-center position-relative mb-4 mb-md-0">
                    {/* عکس پروفایل */}
                    <img
                        src="/profile.jpg"
                        alt="Sepideh"
                        className="profile-img"
                    />
                </div>

                {/* متن */}
                <div className="col-md-7 text-center text-md-start">
                    <h1 className="fw-bold">سپیده کوه‌کمری</h1>
                    <p className="lead">
                        توسعه‌دهنده فرانت‌اند با تمرکز بر React و طراحی رابط کاربری
                    </p>
                    <p>
                        علاقه‌مند به یادگیری، ساخت رابط‌های کاربرپسند و آماده ورود به محیط حرفه‌ای
                    </p>
                </div>

            </div>
        </section>
    );
}

export default Home;