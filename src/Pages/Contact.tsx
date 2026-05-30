import { useState } from 'react';
import type { FormEvent } from 'react';

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <>
            {/* Single Page Header start */}
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Liên hệ</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item"><a href="/">Trang chủ</a></li>
                    <li className="breadcrumb-item"><a href="#">Trang</a></li>
                    <li className="breadcrumb-item active text-white">Liên hệ</li>
                </ol>
            </div>
            {/* Single Page Header End */}

            {/* Contact Start */}
            <div className="container-fluid contact py-5">
                <div className="container py-5">
                    <div className="p-5 bg-light rounded">
                        <div className="row g-4">
                            <div className="col-12">
                                <div className="text-center mx-auto" style={{ maxWidth: '700px' }}>
                                    <h1 className="text-primary">Kết nối với chúng tôi</h1>
                                    <p className="mb-4">Chúng tôi luôn sẵn sàng lắng nghe ý kiến từ bạn. Vui lòng điền thông tin vào form bên dưới để gửi tin nhắn cho chúng tôi.</p>
                                </div>
                            </div>
                            <div className="col-lg-12">
                                <div className="h-100 rounded">
                                    <iframe className="rounded w-100" 
                                        style={{ height: '400px', border: 0 }} 
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5264.187224598817!2d105.95872167807693!3d21.098907820560576!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135078c3f98298b%3A0xcbadcffd053de096!2zVHLGsOG7nW5nIENhbyDEkeG6s25nIEzDvSBUaMOhaSBU4buV!5e0!3m2!1svi!2s!4v1778468848073!5m2!1svi!2s" 
                                        allowFullScreen={true}
                                        loading="lazy" 
                                        referrerPolicy="no-referrer-when-downgrade">
                                    </iframe>
                                </div>
                            </div>
                            <div className="col-lg-7">
                                {submitted ? (
                                    <div className="text-center p-5 bg-white rounded h-100 d-flex flex-column align-items-center justify-content-center">
                                        <i className="fas fa-check-circle fa-5x text-primary mb-4"></i>
                                        <h2 className="text-primary fw-bold">Gửi thông tin thành công!</h2>
                                        <p className="mt-3 fs-5">Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi lại cho bạn trong thời gian sớm nhất.</p>
                                        <button onClick={() => setSubmitted(false)} className="btn btn-outline-primary rounded-pill px-4 py-2 mt-3">Gửi tin nhắn mới</button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit}>
                                        <input type="text" className="w-100 form-control border-0 py-3 mb-4" placeholder="Tên của bạn" required />
                                        <input type="email" className="w-100 form-control border-0 py-3 mb-4" placeholder="Email của bạn" required />
                                        <textarea className="w-100 form-control border-0 mb-4" rows={5} cols={10} placeholder="Tin nhắn của bạn" required></textarea>
                                        <button className="w-100 btn form-control border-secondary py-3 bg-white text-primary " type="submit">Gửi ngay</button>
                                    </form>
                                )}
                            </div>
                            <div className="col-lg-5">
                                <div className="d-flex p-4 rounded mb-4 bg-white">
                                    <i className="fas fa-map-marker-alt fa-2x text-primary me-4"></i>
                                    <div>
                                        <h4>Địa chỉ</h4>
                                        <p className="mb-2">3XX7+5CV, Nút giao cầu vượt, Đại Đình, Từ Sơn, Bắc Ninh, Việt Nam</p>
                                    </div>
                                </div>
                                <div className="d-flex p-4 rounded mb-4 bg-white">
                                    <i className="fas fa-envelope fa-2x text-primary me-4"></i>
                                    <div>
                                        <h4>Gửi Email</h4>
                                        <p className="mb-2">http://www.lic.edu.vn/</p>
                                    </div>
                                </div>
                                <div className="d-flex p-4 rounded bg-white">
                                    <i className="fa fa-phone-alt fa-2x text-primary me-4"></i>
                                    <div>
                                        <h4>Điện thoại</h4>
                                        <p className="mb-2">+84 02223755755</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Contact End */}
        </>
    )
}

export default Contact;
