// "2 of 6 lessons complete", with a bar.
export default function ProgressBar({ done, total }) {
    return (
        <div className="progress">
            <div
                className="progress-track"
                role="progressbar"
                aria-label="Course progress"
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={done}
            >
                <span className="progress-fill" style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
            </div>
            <p className="progress-text">{done} of {total} complete</p>
        </div>
    );
}
