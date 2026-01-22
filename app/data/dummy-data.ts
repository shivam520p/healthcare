import { ReminderCards } from "../types";

interface HomeListData {
    title: string,
    image: string;
    link?: string
}
export const homeListData: HomeListData[] = [
    {
        title: 'Questions',
        image: require('../assets/images/question.png')
    },
    {
        title: 'Reminders',
        image: require('../assets/images/reminder.png'),
        link: 'Reminders'
    },
    {
        title: 'Messages',
        image: require('../assets/images/message.png')
    },
    {
        title: 'Calendar',
        image: require('../assets/images/calender.png')
    }
]

export const reminderCardData: ReminderCards[] = [
    {
        id: "1",
        title: 'Path lab pharmacy',
        distance: "5Km",
        rating: 4.5,
        review: 120,
        image: require("../assets/images/docter-in-pharma.jpg")
    },
    {
        id: "2",
        title: '24 pharmacy',
        distance: "5Km",
        rating: 4.5,
        review: 120,
        image: require('../assets/images/girl-in-pharma.png')
    },
    {
        id: "3",
        title: 'Path lab pharmacy',
        distance: "5Km",
        rating: 4.5,
        review: 120,
        image: require("../assets/images/docter-in-pharma.jpg")
    },
    {
        id: "4",
        title: '24 pharmacy',
        distance: "5Km",
        rating: 4.5,
        review: 120,
        image: require('../assets/images/girl-in-pharma.png')
    }
]