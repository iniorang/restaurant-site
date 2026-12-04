export default function figCapt({ imageUrl, altText, captionText, size }) {
    return (
        <figure>
            <div className="overflow-hidden border border-apple-heading/20">
                <img
                    src={imageUrl}
                    alt={altText}
                    className={`${size} w-full object-cover`}
                />
            </div>
            <figcaption className="mt-2.5 border-b border-apple-heading/15 pb-2 text-xs font-medium uppercase tracking-widest text-apple-body/80">
                {captionText}
            </figcaption>
        </figure>
    )
}
