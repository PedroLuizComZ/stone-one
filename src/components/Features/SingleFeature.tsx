import { Link } from "@/i18n/navigation";
import { Feature } from "@/types/feature";

const SingleFeature = ({ feature }: { feature: Feature }) => {
  const { icon, title, paragraph, href } = feature;

  const body = (
    <>
      <div className="bg-primary/10 text-primary mb-10 flex h-[70px] w-[70px] items-center justify-center rounded-md">
        {icon}
      </div>
      <h3 className="mb-5 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl dark:text-white">
        {title}
      </h3>
      <p className="text-body-color pr-[10px] text-base leading-relaxed font-medium">
        {paragraph}
      </p>
    </>
  );

  // SOS-015 R4.3: the card with a page becomes a link; the other five are untouched.
  return (
    <div className="w-full">
      {href ? (
        <Link
          href={href}
          className="wow fadeInUp group block"
          data-wow-delay=".15s"
        >
          {body}
        </Link>
      ) : (
        <div className="wow fadeInUp" data-wow-delay=".15s">
          {body}
        </div>
      )}
    </div>
  );
};

export default SingleFeature;
