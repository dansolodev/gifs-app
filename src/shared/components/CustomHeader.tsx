interface Props {
    title: string;
    description?: string
}

export const CustomHeader = ({ title, description }: Props) => {
    return (
        <div className="content-center">
            <h1>{title}</h1>
            {description && <p data-testid="p-header-desc">{description}</p>}
        </div>
    );
};