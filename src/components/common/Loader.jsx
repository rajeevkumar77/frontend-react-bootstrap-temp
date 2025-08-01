import { ScaleLoader } from "react-spinners";

function Loader({ color, size }) {
  return (
    <div className="d-flex justify-content-center align-items-center">
      <ScaleLoader
        color={color || "rgb(54, 83, 215)"}
        loading={true}
        cssOverride={{}}
        height={size || 40} // ScaleLoader uses height/width instead of "size"
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  );
}

export default Loader;
