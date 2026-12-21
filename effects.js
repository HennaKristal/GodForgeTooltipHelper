// Add new effects here. Keys must match the text shown on GodForge.
// The matching is case-insensitive and ignores surrounding whitespace.

const GodForgeEffects = {
    "ACC Up": {
        type: "buff",
        description: "Increases ACC"
    },
    "ACC Up I": {
        type: "buff",
        description: "Increases ACC 30%"
    },
    "ACC Up II": {
        type: "buff",
        description: "Increases ACC 50%"
    },
    "ACC Up III": {
        type: "buff",
        description: "Increases ACC 60%"
    },
    "Arcane Aegis": {
        type: "buff",
        description: "Reduce Divinity Reductions by 5%-25% multiplicatively per stack. Stacks are removed at the end of the hero's turn."
    },
    "Arcane Aegis I": {
        type: "buff",
        description: "Reduce Divinity Reductions by 5% multiplicatively per stack. Stacks are removed at the end of the hero's turn."
    },
    "Arcane Aegis II": {
        type: "buff",
        description: " Reduce Divinity Reductions by 15% multiplicatively per stack. Stacks are removed at the end of the hero's turn."
    },
    "Arcane Aegis III": {
        type: "buff",
        description: "Reduce Divinity Reductions by 25% multiplicatively per stack. Stacks are removed at the end of the hero's turn."
    },
    "ATK Up": {
        type: "buff",
        description: "Increase ATK"
    },
    "ATK Up I": {
        type: "buff",
        description: "Increase ATK by 30%"
    },
    "ATK Up II": {
        type: "buff",
        description: "Increase ATK by 50%"
    },
    "ATK Up III": {
        type: "buff",
        description: "Increase ATK by 60%"
    },
    "Backfire": {
        type: "buff",
        description: "When this hero would gain a non-resisted Debuff, prevent it and apply the debuff to the enemy instead. Duration is reduced when activation."
    },
    "Barrier": {
        type: "buff",
        description: "Absorbs incoming damage. Barriers can increase when additional Barriers are placed on the hero."
    },
    "Block Debuff": {
        type: "buff",
        description: "Blocks the next incoming Debuff placed on this hero. Duration is reduced when activated."
    },
    "Block Debuffs": {
        type: "buff",
        description: "Blocks the next incoming Debuff placed on this hero. Duration is reduced when activated."
    },
    "Counter": {
        type: "buff",
        description: "When an enemy attacks this hero, they counter with their Basic Ability."
    },
    "Retaliate": {
        type: "buff",
        description: "When an enemy attacks this hero, they retaliate with their Basic Ability."
    },
    "DEF Up": {
        type: "buff",
        description: "Increase DEF"
    },
    "DEF Up I": {
        type: "buff",
        description: "Increase DEF by 30%"
    },
    "DEF Up II": {
        type: "buff",
        description: "Increase DEF by 50%"
    },
    "DEF Up III": {
        type: "buff",
        description: "Increase DEF by 60%"
    },
    "FTH Up": {
        type: "buff",
        description: "Increase FTH"
    },
    "FTH Up I": {
        type: "buff",
        description: "Increase FTH by 10%"
    },
    "FTH Up II": {
        type: "buff",
        description: "Increase FTH by 20%"
    },
    "FTH Up III": {
        type: "buff",
        description: "Increase FTH by 30%"
    },
    "Immortal": {
        type: "buff",
        description: "Prevents defeat and leaves the hero at 1 HP. Each activation reduces the duration."
    },
    "Immune": {
        type: "buff",
        description: "This hero is immune to all negative effects."
    },
    "Intercept": {
        type: "buff",
        description: "Redirects attacks to the hero who placed Intercept. Redirected damage cannot be critical. Duration is reduced once per attack, regardless of the number of hits."
    },
    "Mend": {
        type: "buff",
        description: "Reduce Bleed Stacks by 2 and Heal 10% HP at the start of the turn."
    },
    "Mirror": {
        type: "buff",
        description: "Copies a buff."
    },
    "Phoenix": {
        type: "buff",
        description: "Instantly revive upon death with 50% HP and 50% turn meter. Duration is reduced on activation."
    },
    "Precision": {
        type: "buff",
        description: "Guarantees an attack inflicts a Crushing Hit."
    },
    "Protect": {
        type: "buff",
        description: "Redirects incoming damage to the hero who placed protect. Redirected damage is negated."
    },
    "Protect I": {
        type: "buff",
        description: "Redirects 20% of incoming damage to the hero who placed protect. Redirected damage is negated."
    },
    "Protect II": {
        type: "buff",
        description: "Redirects 40% of incoming damage to the hero who placed protect. Redirected damage is negated."
    },
    "Protect III": {
        type: "buff",
        description: "Redirects 60% of incoming damage to the hero who placed protect. Redirected damage is negated."
    },
    "Radiance": {
        type: "buff",
        description: "Decrease damage received by 10%-30% and reflects the decreased damage back to the attacker."
    },
    "Radiance I": {
        type: "buff",
        description: "Decrease damage received by 10% and reflects the decreased damage back to the attacker."
    },
    "Radiance II": {
        type: "buff",
        description: "Decrease damage received by 20% and reflects the decreased damage back to the attacker."
    },
    "Radiance III": {
        type: "buff",
        description: "Decrease damage received by 30% and reflects the decreased damage back to the attacker."
    },
    "RES Up": {
        type: "buff",
        description: "Increase RES"
    },
    "RES Up I": {
        type: "buff",
        description: "Increase RES by 30%"
    },
    "RES Up II": {
        type: "buff",
        description: "Increase RES by 50%"
    },
    "RES Up III": {
        type: "buff",
        description: "Increase RES by 60%"
    },
    "Ricochet": {
        type: "buff",
        description: "A hit bounces to another target as specified by the ability."
    },
    "Sharpen": {
        type: "buff",
        description: "Increase Crushing Hit Chance and Crushing Hit bonus."
    },
    "Sharpen I": {
        type: "buff",
        description: "Increase Crushing Hit Chance and Crushing Hit bonus by 15%."
    },
    "Sharpen II": {
        type: "buff",
        description: "Increase Crushing Hit Chance and Crushing Hit bonus by 30%."
    },
    "Sharpen III": {
        type: "buff",
        description: "Increase Crushing Hit Chance and Crushing Hit bonus by 40%."
    },
    "Shield": {
        type: "buff",
        description: "Absorbs incoming damage equal to the strength of the shield before depleting HP. Shields cannot stack or be increased."
    },
    "SPD Up": {
        type: "buff",
        description: "Increase SPD"
    },
    "SPD Up I": {
        type: "buff",
        description: "Increase SPD by 10%"
    },
    "SPD Up II": {
        type: "buff",
        description: "Increase SPD by 20%"
    },
    "SPD Up III": {
        type: "buff",
        description: "Increase SPD by 30%"
    },
    "Stalwart": {
        type: "buff",
        description: "This hero is immune to Disables. The duration is reduced when an enemy attempts to Disable the hero. Will remove Disable when placed on this Hero."
    },
    "Temporal Aegis": {
        type: "buff",
        description: "Reduce Turn Meter Reductions by 5%-25% multiplicatively per stack. Stacks are removed at the end of the hero's turn."
    },
    "Temporal Aegis I": {
        type: "buff",
        description: "Reduce Turn Meter Reductions by 5% multiplicatively per stack. Stacks are removed at the end of the hero's turn."
    },
    "Temporal Aegis II": {
        type: "buff",
        description: "Reduce Turn Meter Reductions by 15% multiplicatively per stack. Stacks are removed at the end of the hero's turn."
    },
    "Temporal Aegis III": {
        type: "buff",
        description: "Reduce Turn Meter Reductions by 25% multiplicatively per stack. Stacks are removed at the end of the hero's turn."
    },
    "Vanish": {
        type: "buff",
        description: "Cannot be directly targeted with attacks."
    },
    "Ward": {
        type: "buff",
        description: "Decrease the damage received by 100%."
    },
    "ACC Down": {
        type: "debuff",
        description: "Decrease ACC"
    },
    "ACC Down I": {
        type: "debuff",
        description: "Decrease ACC by 30%"
    },
    "ACC Down II": {
        type: "debuff",
        description: "Decrease ACC by 50%"
    },
    "ACC Down III": {
        type: "debuff",
        description: "Decrease ACC by 60%"
    },
    "Acid": {
        type: "debuff",
        description: "When taking a turn, inflict 5% max HP damage to this hero. Damage is doubled to shields and and barriers. Also disables armor set bonuses."
    },
    "Aetherburn": {
        type: "debuff",
        description: "When taking a turn, decrease the divinity of all allied heroes. Does not reduce boss divinity. Also increase the chance this hero inflicts a glancing hit."
    },
    "Aetherburn I": {
        type: "debuff",
        description: "When taking a turn, decrease the divinity of all allied heroes by 3%. Does not reduce boss divinity. Also increase the chance this hero inflicts a glancing hit by 5%."
    },
    "Aetherburn II": {
        type: "debuff",
        description: "When taking a turn, decrease the divinity of all allied heroes by 6%. Does not reduce boss divinity. Also increase the chance this hero inflicts a glancing hit by 10%."
    },
    "Aetherburn III": {
        type: "debuff",
        description: "When taking a turn, decrease the divinity of all allied heroes by 9%. Does not reduce boss divinity. Also increase the chance this hero inflicts a glancing hit by 15%."
    },
    "ATK Down": {
        type: "debuff",
        description: "Decrease ATK"
    },
    "ATK Down I": {
        type: "debuff",
        description: "Decrease ATK by 30%"
    },
    "ATK Down II": {
        type: "debuff",
        description: "Decrease ATK by 50%"
    },
    "ATK Down III": {
        type: "debuff",
        description: "Decrease ATK by 60%"
    },
    "Banish": {
        type: "debuff",
        description: "Enemies that die with this debuff (or is placed before death) cannot be revived whilst this is on. When a revive occurs the duration of this debuff is reduced."
    },
    "Blaze": {
        type: "debuff",
        description: "When taking a turn, inflict damage 2-4% MAX HP to each hero on this hero's team. This is doubled for the hero talking the turn."
    },
    "Blaze I": {
        type: "debuff",
        description: "When taking a turn, inflict damage 2% MAX HP to each hero on this hero's team. This is doubled for the hero talking the turn."
    },
    "Blaze II": {
        type: "debuff",
        description: "When taking a turn, inflict damage 3% MAX HP to each hero on this hero's team. This is doubled for the hero talking the turn."
    },
    "Blaze III": {
        type: "debuff",
        description: "When taking a turn, inflict damage 4% MAX HP to each hero on this hero's team. This is doubled for the hero talking the turn."
    },
    "Bleed": {
        type: "debuff",
        description: "On the affected hero's turn, deal damage equal to 1.5% of their MAX HP per stack. Stacks up to 10 times."
    },
    "Block Revive": {
        type: "debuff",
        description: "Enemies defeated with this debuff cannot be revived."
    },
    "Blunt": {
        type: "debuff",
        description: "Decreases Crushing Hit Chance and Crushing Hit bonus."
    },
    "Blunt I": {
        type: "debuff",
        description: "Decreases Crushing Hit Chance and Crushing Hit bonus by 15%."
    },
    "Blunt II": {
        type: "debuff",
        description: "Decreases Crushing Hit Chance and Crushing Hit bonus by 30%."
    },
    "Blunt III": {
        type: "debuff",
        description: "Decreases Crushing Hit Chance and Crushing Hit bonus by 40%."
    },
    "Charm": {
        type: "debuff",
        description: "When the hero that placed Charm is attacked, the Charmed Hero will receive the attack instead. Will not activate if this hero attacks the enemy that placed the Charm. Only one Charm can be active on a team at any time."
    },
    "Corrupt": {
        type: "debuff",
        description: "The hero that placed corrupt will steal any Buff placed on the enemy. Duration is reduced when activated."
    },
    "Curse": {
        type: "debuff",
        description: "Decrease healing received and the strenght of shields and barriers."
    },
    "Curse I": {
        type: "debuff",
        description: "Decrease healing received and the strenght of shields and barriers by 25%."
    },
    "Curse II": {
        type: "debuff",
        description: "Decrease healing received and the strenght of shields and barriers by 50%."
    },
    "Curse III": {
        type: "debuff",
        description: "Decrease healing received and the strenght of shields and barriers by 75%."
    },
    "Dark Tidings": {
        type: "debuff",
        description: "Each Stack decreases the damage inflicted by 5%. Stacks up to 5 times and can only be removed when this hero casts their Ultimate (when all stacks are removed). At Max Stacks, also decrease SPD and FTH by 10%."
    },
    "DEF Down": {
        type: "debuff",
        description: "Decrease DEF"
    },
    "DEF Down I": {
        type: "debuff",
        description: "Decrease DEF by 30%"
    },
    "DEF Down II": {
        type: "debuff",
        description: "Decrease DEF by 50%"
    },
    "DEF Down III": {
        type: "debuff",
        description: "Decrease DEF by 60%"
    },
    "Drain": {
        type: "debuff",
        description: "This hero receives 10%-30% increased damage and attackers Heal for 10%-30% of the damage inflicted."
    },
    "Drain I": {
        type: "debuff",
        description: "This hero receives 10% increased damage and attackers Heal for 10% of the damage inflicted."
    },
    "Drain II": {
        type: "debuff",
        description: "This hero receives 20% increased damage and attackers Heal for 20% of the damage inflicted."
    },
    "Drain III": {
        type: "debuff",
        description: "This hero receives 30% increased damage and attackers Heal for 30% of the damage inflicted."
    },
    "FTH Down": {
        type: "debuff",
        description: "Decrease FTH"
    },
    "FTH Down I": {
        type: "debuff",
        description: "Decrease FTH by 10%"
    },
    "FTH Down II": {
        type: "debuff",
        description: "Decrease FTH by 20%"
    },
    "FTH Down III": {
        type: "debuff",
        description: "Decrease FTH by 30%"
    },
    "Hex": {
        type: "debuff",
        description: "Allies receive 5%-15% of damage inflicted to this hero. The damage is halved for AoE attacks."
    },
    "Hex I": {
        type: "debuff",
        description: "Allies receive 5% of damage inflicted to this hero. The damage is halved for AoE attacks."
    },
    "Hex II": {
        type: "debuff",
        description: "Allies receive 10% of damage inflicted to this hero. The damage is halved for AoE attacks."
    },
    "Hex III": {
        type: "debuff",
        description: "Allies receive 15% of damage inflicted to this hero. The damage is halved for AoE attacks."
    },
    "Lock Core": {
        type: "debuff",
        description: "Prevents the use of the hero's Core Ability."
    },
    "Lock Passive": {
        type: "debuff",
        description: "Prevents the use of the hero's Passive Ability."
    },
    "Lock Ultimate": {
        type: "debuff",
        description: "Prevents the use of the hero's Ultimate Ability."
    },
    "RES Down": {
        type: "debuff",
        description: "Decrease RES"
    },
    "RES Down I": {
        type: "debuff",
        description: "Decrease RES by 30%"
    },
    "RES Down II": {
        type: "debuff",
        description: "Decrease RES by 50%"
    },
    "RES Down III": {
        type: "debuff",
        description: "Decrease RES by 60%"
    },
    "SPD Down": {
        type: "debuff",
        description: "Decrease SPD"
    },
    "SPD Down I": {
        type: "debuff",
        description: "Decrease SPD by 10%"
    },
    "SPD Down II": {
        type: "debuff",
        description: "Decrease SPD by 20%"
    },
    "SPD Down III": {
        type: "debuff",
        description: "Decrease SPD by 30%"
    },
    "Terrify": {
        type: "debuff",
        description: "Increases Divinity Cost by 50%"
    },
    "Vulnerable": {
        type: "debuff",
        description: "Increases damage inflicted by debuffs"
    },
    "Vulnerable I": {
        type: "debuff",
        description: "Increases damage inflicted by debuffs by 20%"
    },
    "Vulnerable II": {
        type: "debuff",
        description: "Increases damage inflicted by debuffs by 30%"
    },
    "Vulnerable III": {
        type: "debuff",
        description: "Increases damage inflicted by debuffs by 40%"
    },
    "Confuse": {
        type: "disable",
        description: "This hero attacks a random ally with its basic ability on its turn, doing 75% reduced damage."
    },
    "Despair": {
        type: "disable",
        description: "Prevents Buffs or Positive Effects being placed. Duration is reduced when receiving a Buff or Effect. Hero misses their next turn."
    },
    "Freeze": {
        type: "disable",
        description: "Incoming Turn Meter Fill effects are reduced by 50%. Hero misses their next turn."
    },
    "Petrify": {
        type: "disable",
        description: "Reduce divinity gain effects by 50%. The affected hero misses their next turn."
    },
    "Shade": {
        type: "disable",
        description: "Permanently removes the hero from Ally Team Control. Shades cannot be targeted or take turns and will join the Caster's Basic Attacks. When the Caster is defeated, all Shades are defeated and Shade is removed."
    },
    "Sleep": {
        type: "disable",
        description: "Increases damage received by 30%. Duration is reduced when attacked. Hero misses their next turn."
    },
    "Stun": {
        type: "disable",
        description: "Hero misses their next turn."
    },
    "Taunt": {
        type: "disable",
        description: "Forces the hero to attack the target that placed Taunt using their Basic Ability and  will inflict 25% decreased damage."
    },
    "Revive": {
        type: "action",
        description: "Revives a defeated ally."
    },
};
