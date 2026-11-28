type DataType = {
    id: number
    title: string,
    img: string,
    description: string,
    icon: string
}[]

export const workProcessData: DataType = [
    {
        id: 1,
        title: "Discovery",
        img: "/images/shapes/workprocess-shape1.png",
        icon: "ri-search-line",
        description: "We start by understanding your business, goals and audience through a detailed discovery call and market research.",
    },
    {
        id: 2,
        title: "Strategy & Design",
        img: "/images/shapes/workprocess-shape2.png",
        icon: "ri-draft-line",
        description: "Based on our findings, we build a tailored digital strategy and create designs and content plans for your approval.",
    },
    {
        id: 3,
        title: "Launch & Optimise",
        img: "/images/shapes/workprocess-shape1.png",
        icon: "ri-rocket-line",
        description: "We launch your campaigns or website, then continuously monitor performance and optimise for the best possible results.",
    },
]
