const NotFound = () => {
    return (
        <>
            {/* Single Page Header start */}
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Lỗi 404</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item"><a href="/">Trang chủ</a></li>
                    <li className="breadcrumb-item"><a href="#">Trang</a></li>
                    <li className="breadcrumb-item active text-white">404</li>
                </ol>
            </div>
            {/* Single Page Header End */}

            {/* 404 Start */}
            <div className="container-fluid py-5">
                <div className="container py-5 text-center">
                    <div className="row justify-content-center">
                        <div className="col-lg-6">
                            <i className="bi bi-exclamation-triangle display-1 text-secondary"></i>
                            <h1 className="display-1">404</h1>
                            <h1 className="mb-4">Không tìm thấy trang</h1>
                            <p className="mb-4">Chúng tôi xin lỗi, trang bạn đang tìm kiếm không tồn tại trên website của chúng tôi! Bạn có thể quay lại trang chủ hoặc thử tìm kiếm lại.</p>
                            <a className="btn border-secondary rounded-pill py-3 px-5" href="/">Quay lại trang chủ</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* 404 End */}
        </>
    )
}

export default NotFound
