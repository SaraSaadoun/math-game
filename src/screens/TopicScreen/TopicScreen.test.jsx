import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TopicScreen } from './TopicScreen'

function getStartButton() {
  return screen.getByRole('button', { name: 'Start game' })
}

function getPlayButton() {
  return screen.getByRole('button', { name: /let's play/i })
}

async function pickGradeAndTask(user, gradeName, taskName) {
  await user.click(screen.getByRole('button', { name: gradeName }))
  const tasks = screen.getByRole('group', { name: 'Choose a task' })
  await user.click(within(tasks).getByRole('button', { name: taskName }))
}

describe('TopicScreen', () => {
  it('grades beyond 3 are disabled and marked "Coming soon"', () => {
    render(<TopicScreen onContinue={vi.fn()} />)

    const grade4 = screen.getByRole('button', { name: /grade 4/i })
    expect(grade4).toBeDisabled()
    expect(screen.getAllByText('Coming soon').length).toBeGreaterThan(0)
  })

  it('paginates the grade grid instead of scrolling, 4 per page', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    expect(screen.getByRole('button', { name: /grade 1/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /grade 5/i })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Next page' }))

    expect(screen.getByRole('button', { name: /grade 5/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /grade 6/i })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /grade 1/i })).not.toBeInTheDocument()
  })

  it('grade detail: only shows task tiles valid for the selected grade, plus Mix', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(getStartButton()).toBeDisabled()

    const tasks = screen.getByRole('group', { name: 'Choose a task' })
    const taskNames = within(tasks)
      .getAllByRole('button')
      .map((b) => b.textContent)

    expect(taskNames[0]).toMatch(/mix/i)
    expect(taskNames.some((t) => /addition/i.test(t))).toBe(true)
    expect(taskNames.some((t) => /subtraction/i.test(t))).toBe(true)
    expect(taskNames.some((t) => /times tables/i.test(t))).toBe(false)
    expect(taskNames.some((t) => /division/i.test(t))).toBe(false)
    expect(taskNames.some((t) => /fractions/i.test(t))).toBe(false)
  })

  it('Grade 2 includes Multiplication 1-5 on top of Addition/Subtraction', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 2/i }))

    const tasks = screen.getByRole('group', { name: 'Choose a task' })
    const taskNames = within(tasks)
      .getAllByRole('button')
      .map((b) => b.textContent)

    expect(taskNames.some((t) => /times tables 1-5/i.test(t))).toBe(true)
    expect(taskNames.some((t) => /times tables 6-10/i.test(t))).toBe(false)
  })

  it('Start enables once a grade and a task are both picked, and opens the settings modal', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(getStartButton()).toBeDisabled()

    const tasks = screen.getByRole('group', { name: 'Choose a task' })
    await user.click(within(tasks).getByRole('button', { name: /mix/i }))
    expect(getStartButton()).toBeEnabled()

    await user.click(getStartButton())
    expect(screen.getByRole('heading', { name: 'Set up your game' })).toBeInTheDocument()
  })

  it('"Let\'s play!" calls onContinue with the default time, question count and difficulty', async () => {
    const onContinue = vi.fn()
    const user = userEvent.setup()
    render(<TopicScreen onContinue={onContinue} />)

    await pickGradeAndTask(user, /grade 1/i, /mix/i)
    await user.click(getStartButton())
    await user.click(getPlayButton())

    expect(onContinue).toHaveBeenCalledWith({
      mode: 'grade',
      gradeId: 'g1',
      topicId: 'mixed',
      timePerQuestion: 30,
      numberOfQuestions: 5,
      difficulty: 2,
    })
  })

  it('the time, question-count steppers and difficulty pills all carry through to onContinue', async () => {
    const onContinue = vi.fn()
    const user = userEvent.setup()
    render(<TopicScreen onContinue={onContinue} />)

    await pickGradeAndTask(user, /grade 1/i, /mix/i)
    await user.click(getStartButton())

    await user.click(screen.getByRole('button', { name: 'Increase time' }))
    await user.click(screen.getByRole('button', { name: 'Increase number of questions' }))
    await user.click(screen.getByRole('button', { name: 'Hard' }))
    await user.click(getPlayButton())

    expect(onContinue).toHaveBeenCalledWith({
      mode: 'grade',
      gradeId: 'g1',
      topicId: 'mixed',
      timePerQuestion: 35,
      numberOfQuestions: 6,
      difficulty: 3,
    })
  })

  it('"Change task" closes the settings modal without continuing', async () => {
    const onContinue = vi.fn()
    const user = userEvent.setup()
    render(<TopicScreen onContinue={onContinue} />)

    await pickGradeAndTask(user, /grade 1/i, /mix/i)
    await user.click(getStartButton())
    await user.click(screen.getByRole('button', { name: /change task/i }))

    expect(screen.queryByRole('heading', { name: 'Set up your game' })).not.toBeInTheDocument()
    expect(onContinue).not.toHaveBeenCalled()
  })

  it('Back returns from the grade detail view to the grade grid', async () => {
    const user = userEvent.setup()
    render(<TopicScreen onContinue={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: /grade 1/i }))
    expect(screen.getByText('Grade 1')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /back/i }))
    expect(screen.getByRole('heading', { name: 'Pick what to practice' })).toBeInTheDocument()
  })
})
