// import { useEffect, useRef } from "react";

// function WebcamPreview() {
//   const videoRef = useRef(null);

//   useEffect(() => {
//     navigator.mediaDevices
//       .getUserMedia({ video: true })
//       .then(stream => {
//         videoRef.current.srcObject = stream;
//       })
//       .catch(err => console.error(err));
//   }, []);

//   return (
//     <video
//       ref={videoRef}
//       autoPlay
//       muted
//       style={{
//         width: "100%",
//         borderRadius: "16px",
//       }}
//     />
//   );
// }

// export default WebcamPreview;
