import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Yekan Bakh",
          "system-ui",
          "Segoe UI",
          "sans-serif"
        ],
        poppins: [
          "Poppins Latin",
          "system-ui",
          "sans-serif"
        ]
      },
      colors: {
        canvas: "#f5f2fd",
        ink: "#171326",
        muted: "#645e73",
        brand: "#6144e6"
      },
      boxShadow: {
        card: "0 16px 34px -16px #6749ba55",
        navbar: "0 16px 32px -17px #5940b454"
      },
      keyframes: {
        "team-orbit": {
          from: { "offset-distance": "var(--orbit-start)" },
          to: { "offset-distance": "calc(var(--orbit-start) + 100%)" }
        },
        "team-profile-enter": {
          from: { opacity: "0", scale: ".97" },
          to: { opacity: "1", scale: "1" }
        },
        "project-ticker": {
          to: {
            translate: "-50% 0"
          }
        },
        "lighthouse-rise": {
          "0%, 6%, 100%": {
            "--lighthouse-progress": "0"
          },
          "31%, 97%": {
            "--lighthouse-progress": "1"
          }
        },
        "terminal-type": {
          "0%, 6%, 96%, 100%": {
            "clip-path": "inset(0 100% 0 0)"
          },
          "28%, 94%": {
            "clip-path": "inset(0)"
          }
        },
        "terminal-print": {
          "0%, 34%, 96%, 100%": {
            "clip-path": "inset(0 0 100% 0)"
          },
          "60%, 94%": {
            "clip-path": "inset(0)"
          }
        },
        "hero-card-float": {
          "0%, 100%": {
            translate: "0 -4px"
          },
          "50%": {
            translate: "0 4px"
          }
        },
        "robot-ring-outer": {
          "0%, 100%": {
            transform: "rotate(0) scaleY(1)"
          },
          "25%": {
            transform: "rotate(11deg) scaleY(.65)"
          },
          "50%": {
            transform: "rotate(3deg) scaleY(1.24)"
          },
          "75%": {
            transform: "rotate(-8deg) scaleY(.82)"
          }
        },
        "robot-ring-inner": {
          "0%, 100%": {
            transform: "rotate(0) scaleY(1)"
          },
          "25%": {
            transform: "rotate(-14deg) scaleY(1.16)"
          },
          "50%": {
            transform: "rotate(-3deg) scaleY(.72)"
          },
          "75%": {
            transform: "rotate(7deg) scaleY(1.25)"
          }
        },
        "robot-ring-light": {
          to: {
            "stroke-dashoffset": "-100"
          }
        },
        "robot-blink": {
          "0%, 29%, 33%, 81%, 85%, 100%": {
            scale: "1 1"
          },
          "31%, 83%": {
            scale: "1 .08"
          }
        },
        "process-slide-in": {
          from: {
            opacity: "0",
            translate: "0 6px"
          },
          to: {
            opacity: "1",
            translate: "0 0"
          }
        },
        "workflow-sequence": {
          "0%": {
            "--workflow-progress": "0"
          },
          "45%, 100%": {
            "--workflow-progress": "1"
          }
        },
        "capability-art-enter": {
          from: {
            opacity: "0",
            transform: "translateY(12px)"
          },
          to: {
            opacity: "1",
            transform: "translateY(0)"
          }
        },
        "capability-device-float": {
          "0%, 100%": {
            transform: "translateY(0)"
          },
          "50%": {
            transform: "translateY(-9px)"
          }
        },
        "capability-layer-drift": {
          "0%, 100%": {
            transform: "translate(0, 0)"
          },
          "50%": {
            transform: "translate(-5px, 7px)"
          }
        },
        "capability-orbit": {
          to: {
            transform: "rotate(360deg)"
          }
        },
        "capability-status-pulse": {
          "0%, 100%": {
            opacity: ".35"
          },
          "50%": {
            opacity: "1"
          }
        },
        "capability-wave-draw": {
          "0%, 10%": {
            "stroke-dashoffset": "1"
          },
          "55%, 85%": {
            "stroke-dashoffset": "0",
            opacity: "1"
          },
          "100%": {
            "stroke-dashoffset": "0",
            opacity: "0"
          }
        },
        "capability-cursor-move": {
          "0%, 100%": {
            transform: "translate(-18px, 8px)"
          },
          "40%, 70%": {
            transform: "translate(0, 0)"
          }
        },
        "capability-cursor-click": {
          "0%, 39%, 70%, 100%": {
            opacity: "0",
            transform: "scale(.5)"
          },
          "42%": {
            opacity: ".8",
            transform: "scale(.5)"
          },
          "65%": {
            opacity: "0",
            transform: "scale(1.7)"
          }
        },
        "capability-notification": {
          "0%, 10%, 95%, 100%": {
            opacity: "0",
            transform: "translate(12px, 8px)"
          },
          "25%, 75%": {
            opacity: "1",
            transform: "translate(0, 0)"
          }
        },
        "capability-ai-think": {
          "0%, 100%": {
            transform: "scale(.93)",
            "fill-opacity": ".2"
          },
          "50%": {
            transform: "scale(1.08)",
            "fill-opacity": ".65"
          }
        },
        "capability-node-pulse": {
          "0%, 100%": {
            opacity: ".4",
            transform: "scale(.85)"
          },
          "50%": {
            opacity: "1",
            transform: "scale(1.25)"
          }
        },
        "capability-data-flow": {
          to: {
            "stroke-dashoffset": "-40"
          }
        },
        "capability-code-expand": {
          "0%, 100%": {
            transform: "translateX(0)"
          },
          "50%": {
            transform: "translateX(-6px)"
          }
        },
        "capability-code-expand-right": {
          "0%, 100%": {
            transform: "translateX(0)"
          },
          "50%": {
            transform: "translateX(6px)"
          }
        },
        "capability-bar-grow": {
          "0%, 100%": {
            transform: "scaleY(.5)",
            opacity: ".65"
          },
          "50%, 70%": {
            transform: "scaleY(1)",
            opacity: "1"
          }
        },
        "capability-search-scan": {
          "0%, 100%": {
            transform: "translate(0, 0)"
          },
          "35%": {
            transform: "translate(8px, -6px)"
          },
          "70%": {
            transform: "translate(-6px, 4px)"
          }
        },
        "capability-scan-line": {
          "0%, 100%": {
            transform: "translateY(-8px)",
            opacity: ".25"
          },
          "50%": {
            transform: "translateY(8px)",
            opacity: ".8"
          }
        }
      }
    }
  }
} satisfies Config
