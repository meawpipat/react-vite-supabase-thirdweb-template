interface SpinnerProps {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    color?: string;
}

export default function Spinner({ size = 'md', color = 'white' }: SpinnerProps) {
    const sizeClasses = {
        sm: 'w-4 h-4 border-2',
        md: 'w-8 h-8 border-2',
        lg: 'w-12 h-12 border-3',
        xl: 'w-16 h-16 border-4'
    };

    const sizeClass = sizeClasses[size];

    return (
        <div className="flex items-center justify-center">
            <div
                className={`${sizeClass} border-t-transparent rounded-full animate-spin`}
                style={{
                    borderColor: color,
                    borderTopColor: 'transparent'
                }}
            />
        </div>
    );
}
