import React from "react";
import profileImg from "../images/52979.jpg"; // import عکس


function About() {
    return (
        <div className="container mt-5">
            <div className="position-relative overflow-hidden rounded-3 about-bg">
                {/* متن روی تصویر */}
                <div className="text-center p-5 text-white overlay-text">
                    <h1>من برنامه نویس فرانت اند هستم</h1>
                    <p className="lead mt-3">
                        اینجانب متولد 12/8/81 هستم و دارای مدرک دانشگاهی در رشته
                        برنامه نویسی نرم افزار در مقطع فوق دیپلم می‌باشم.
                        <br />
                        در دوران تحصیل مشغول به پروژه‌های تمرینی در حوزه HTML،
                        CSS و JavaScript بوده‌ام.
                        <br />
                        پس از اتمام دانشگاه به صورت پیشرفته با JS, React,
                        Bootstrap کار کرده‌ام و حالا مشتاق ورود به محیط حرفه‌ای
                        هستم.
                        <br />
                        مهارت بالا در کار تیمی و ارتباط با Backend دارم و برای
                        موفقیت در کارم تمام تلاش خود را می‌کنم.
                    </p>
                </div>

                {/* تصویر پس‌زمینه */}
                <img
                    src={profileImg}
                    className="w-100 position-absolute top-0 start-0 about-img"
                    alt="background"
                />
            </div>
        </div>
    );
}

export default About;
