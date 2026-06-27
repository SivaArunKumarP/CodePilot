export default function StatCard({
    title,
    value,
    icon: Icon,
    bgColor,
    iconColor
}) {
    return (

        <div className={`${bgColor} rounded-2xl p-6`}>

            <Icon
                className={`${iconColor} mb-4`}
                size={34}
            />

            <h2 className="text-3xl font-bold">
                {value}
            </h2>

            <p className="text-gray-600 mt-2">
                {title}
            </p>

        </div>

    );
}