import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SetupScreen } from './SetupScreen'

function getContinueButton() {
  return screen.getByRole('button', { name: 'Continue' })
}

function getAddPlayerButton() {
  return screen.getByRole('button', { name: /add player/i })
}

// Only one row's picker can be open at a time, so the open group is always
// the single one currently rendered, regardless of which row opened it.
async function pickCharacter(user, rowIndex, characterIndex) {
  const triggers = screen.getAllByLabelText(/pick a character|change character/i)
  await user.click(triggers[rowIndex])
  const group = screen.getByRole('group', { name: 'Choose a character' })
  const options = within(group).getAllByRole('button')
  await user.click(options[characterIndex])
}

describe('SetupScreen', () => {
  it('starts solo with one player already assigned a default character', async () => {
    render(<SetupScreen onContinue={vi.fn()} />)

    expect(screen.getAllByLabelText(/change character/i)).toHaveLength(1)
    expect(getContinueButton()).toBeDisabled()
  })

  it('enables Continue for a lone player once named (solo play allowed)', async () => {
    const user = userEvent.setup()
    render(<SetupScreen onContinue={vi.fn()} />)

    await user.type(screen.getByPlaceholderText('Player 1 name'), 'Alice')

    expect(getContinueButton()).toBeEnabled()
  })

  it('a newly added player gets a different default character automatically', async () => {
    const user = userEvent.setup()
    render(<SetupScreen onContinue={vi.fn()} />)

    await user.click(getAddPlayerButton())

    expect(screen.getAllByLabelText(/change character/i)).toHaveLength(2)
  })

  it('blocks Continue and shows a hint for duplicate names, case-insensitively', async () => {
    const user = userEvent.setup()
    render(<SetupScreen onContinue={vi.fn()} />)
    await user.click(getAddPlayerButton())

    const nameInputs = screen.getAllByPlaceholderText(/player \d name/i)
    await user.type(nameInputs[0], 'Alice')
    await user.type(nameInputs[1], 'alice')

    expect(screen.getAllByText("Two players can't share a name")).toHaveLength(2)
    expect(getContinueButton()).toBeDisabled()
  })

  it('mutes a character for other rows once it is picked', async () => {
    const user = userEvent.setup()
    render(<SetupScreen onContinue={vi.fn()} />)
    await user.click(getAddPlayerButton())

    await pickCharacter(user, 0, 0)

    const triggers = screen.getAllByLabelText(/pick a character|change character/i)
    await user.click(triggers[1])
    const group = screen.getByRole('group', { name: 'Choose a character' })
    const options = within(group).getAllByRole('button')
    expect(options[0]).toBeDisabled()
  })

  it('hides Remove at the 1-player minimum and Add player at the 6-player maximum', async () => {
    const user = userEvent.setup()
    render(<SetupScreen onContinue={vi.fn()} />)

    expect(screen.queryByLabelText('Remove player')).not.toBeInTheDocument()

    for (let i = 0; i < 5; i++) {
      await user.click(getAddPlayerButton())
    }

    // The roster paginates (4 players per page) instead of scrolling. Adding
    // auto-jumps to the new player's page, so rewind to page 1 before
    // counting "Remove player" buttons across every page.
    expect(screen.queryByRole('button', { name: /add player/i })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Page 1' }))

    let removeCount = 0
    for (;;) {
      removeCount += screen.getAllByLabelText('Remove player').length
      const nextPage = screen.queryByRole('button', { name: 'Next page' })
      if (!nextPage || nextPage.disabled) break
      await user.click(nextPage)
    }

    expect(removeCount).toBe(6)
  })

  it('jumps to the page holding a newly added player, so Add player is always reachable', async () => {
    const user = userEvent.setup()
    render(<SetupScreen onContinue={vi.fn()} />)

    for (let i = 0; i < 4; i++) {
      await user.click(getAddPlayerButton())
    }

    // 5 players now exist (4 added + the initial one); player 5 is alone on
    // page 2, which the last add should have jumped to automatically.
    expect(screen.getByPlaceholderText('Player 5 name')).toBeInTheDocument()
    expect(screen.queryByPlaceholderText('Player 1 name')).not.toBeInTheDocument()
    expect(getAddPlayerButton()).toBeInTheDocument()
  })
})
