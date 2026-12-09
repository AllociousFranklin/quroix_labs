import Image from "next/image";
export default function Loading() {
    return (
        <div className="loading-screen" >
            <div className="loading-image-box" >
                <Image src="/images/loading.gif" className="loading-image" alt="Loading Image" width={864} height={864} sizes="240px" />
            </div>
      </div>
    )
}