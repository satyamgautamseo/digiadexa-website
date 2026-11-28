type DataType = {
    id: number
    label: string
    path: string
    isRoute?: boolean
}[]

export const menuList: DataType = [
    {
        id: 1,
        label: "About",
        path: "/about",
        isRoute: true
    },
    {
        id: 2,
        label: "Services",
        path: "service"
    },
    {
        id: 3,
        label: "Portfolio",
        path: "/portfolio",
        isRoute: true
    },
    {
        id: 4,
        label: "Process",
        path: "how"
    },
    {
        id: 5,
        label: "FAQs",
        path: "faqs"
    },
    {
        id: 6,
        label: "Contact",
        path: "/contact",
        isRoute: true
    },
]
