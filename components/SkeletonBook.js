export default function SkeletonBook() {
  return (
    <div className="recommended__books--skeleton-wrapper">
      {new Array(5).fill(0).map((_, index) => (
        <div className="recommended__books--skeleton" key={index}>
          <div
            className="skeleton"
            style={{ width: "100%", height: "240px", marginBottom: "8px" }}
          ></div>
          <div
            className="skeleton"
            style={{ width: "100%", height: "20px", marginBottom: "8px" }}
          ></div>
          <div
            className="skeleton"
            style={{ width: "90%", height: "16px", marginBottom: "8px" }}
          ></div>
          <div
            className="skeleton"
            style={{ width: "80%", height: "32px", marginBottom: "8px" }}
          ></div>
          <div
            className="skeleton"
            style={{ width: "90%", height: "16px" }}
          ></div>
        </div>
      ))}
    </div>
  );
}
