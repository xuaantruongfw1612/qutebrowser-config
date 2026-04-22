leaderkey = " "

config.load_autoconfig(False)
c.url.start_pages = ["file:///home/truong/.config/qutebrowser/startpage/index.html"]

c.url.default_page = c.url.start_pages[0]

# Core Settings
c.colors.webpage.darkmode.enabled = False
c.content.blocking.method = "both"
c.content.blocking.adblock.lists = [
    "https://easylist.to/easylist/easylist.txt",
    "https://easylist.to/easylist/easyprivacy.txt",
    "https://easylist.to/easylist/fanboy-annoyance.txt",
    "https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/filters.txt",
    "https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/privacy.txt",
    "https://raw.githubusercontent.com/uBlockOrigin/uAssets/master/filters/annoyances.txt",
    "https://raw.githubusercontent.com/bigdargon/hostsVN/master/dist/adblock.txt",
]

c.window.hide_decoration = True
c.fonts.default_family = ["Inconsolata Nerd Font Mono"]
c.fonts.default_size = '14pt'

# Minimalism UI
c.tabs.show = "multiple"
c.statusbar.show = "in-mode"
c.hints.chars = "arstneio"

# Bindings
config.bind('J', 'tab-prev')
config.bind('K', 'tab-next')
config.bind(leaderkey + 'm', 'spawn mpv {url}')
config.bind('<Ctrl-e>', 'spawn foot nvim {file}')
config.bind(leaderkey + 't', 'spawn --userscript translate-selection')
config.bind(leaderkey + 'se', 'spawn --userscript searchbar-external')
config.bind(leaderkey + 'r', 'spawn --userscript readability')
config.bind(leaderkey + 'R', 'config-source')
config.bind(leaderkey + 'y', 'spawn --userscript yank-clean')

print("Qutebrowser config loaded successfully!")
