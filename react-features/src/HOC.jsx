function withLogger (WrappedComponent) {
    return function EnhancedComponent (props) {
        console.log("Component Rendered: ", WrappedComponent.name);
        return <WrappedComponent {...props} />
    }
}

export default withLogger;