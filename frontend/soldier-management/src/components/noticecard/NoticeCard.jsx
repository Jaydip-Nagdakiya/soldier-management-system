  import "./NoticeCard.css";

  function NoticeCard({ notices }) {
    return (
      <>
        <div className="container notice-con text-white">
          <h2 className="mb-4 text-center animate-fadein aqua">Latest Notices</h2>
          {notices.length > 0 ? (
            notices.map((notice) => (
              <div
                className="notice-box text-center animate-slideup"
                key={notice.id}
              >
                <strong className="d-block">
                  {new Date(notice.created_at).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </strong>
                <b>
                  <span>Title:</span>
                  {notice.title}
                </b>
                <hr />
                <p className=" ms-3 text-start">{notice.message}</p>
              </div>
            ))
          ) : (
            <div className="alert alert-warning">No notices available.</div>
          )}
        </div>
      </>
    );
  }

  export default NoticeCard;
