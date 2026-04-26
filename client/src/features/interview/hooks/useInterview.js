import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, generateResumePdf, fixResume, toggleBookmark, getTrends } from "../services/interview.api"
import { useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router"
import { toast } from "react-hot-toast"


export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports, trends, setTrends } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        let response = null
        try {
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
            toast.success("Interview strategy generated!")
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || error.message || "Failed to generate report")
        } finally {
            setLoading(false)
        }

        return response.interviewReport
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        let response = null
        try {
            response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || error.message || "Failed to fetch report")
        } finally {
            setLoading(false)
        }
        return response.interviewReport
    }

    const getReports = async () => {
        setLoading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }

        return response.interviewReports
    }

    const getResumePdf = async (interviewReportId) => {
        setLoading(true)
        let response = null
        try {
            response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            toast.success("Resume downloaded!")
        }
        catch (error) {
            console.log(error)
            toast.error("Failed to generate PDF")
        } finally {
            setLoading(false)
        }
    }

    const fetchTrends = async () => {
        try {
            const response = await getTrends()
            setTrends(response.trends)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
            fetchTrends()
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ interviewId ])

    const fixResumeAction = async (interviewId) => {
        setLoading(true)
        try {
            const response = await fixResume(interviewId)
            setReport(prev => ({ ...prev, tailoredResume: response.tailoredResume }))
            toast.success(response.message || "Resume tailored!")
            return response.tailoredResume
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || "Failed to tailor resume")
        } finally {
            setLoading(false)
        }
    }

    const toggleBookmarkAction = async (interviewId, questionId, type) => {
        try {
            const response = await toggleBookmark(interviewId, questionId, type)
            setReport(prev => {
                const newReport = { ...prev }
                const questions = type === 'technical' ? newReport.technicalQuestions : newReport.behavioralQuestions
                const qIndex = questions.findIndex(q => q._id === questionId)
                if (qIndex > -1) {
                    questions[qIndex].isBookmarked = response.isBookmarked
                }
                return newReport
            })
            toast.success(response.isBookmarked ? "Question bookmarked" : "Bookmark removed")
            return response.isBookmarked
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || "Failed to toggle bookmark")
        }
    }

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf, fixResumeAction, toggleBookmarkAction, trends, fetchTrends }

}